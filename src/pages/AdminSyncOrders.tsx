import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function AdminSyncOrders() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<any>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const checkAccess = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/auth');
        return;
      }

      const { data: hasOwnerRole } = await supabase.rpc('has_role', {
        _user_id: user.id,
        _role: 'owner'
      });

      if (!hasOwnerRole) {
        toast({
          title: "Access Denied",
          description: "Only administrators can access this page.",
          variant: "destructive",
        });
        navigate('/');
      }
    };

    checkAccess();
  }, [navigate, toast]);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('sync-shopify-orders', {
        method: 'POST',
      });

      if (error) throw error;

      setSyncResult(data);
      
      if (data.success) {
        toast({
          title: "Sync Complete",
          description: `${data.synced} orders synced, ${data.skipped} skipped.`,
        });
      } else {
        toast({
          title: "Sync Error",
          description: data.error || "An error occurred while syncing orders.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error('Sync error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to sync Shopify orders.",
        variant: "destructive",
      });
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Sync Shopify Orders</h1>
          <p className="text-muted-foreground">
            Sync all orders from your Shopify store with the authorized buyers database.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order Synchronization</CardTitle>
            <CardDescription>
              This action will fetch all Shopify orders and add buyers to the list of authorized users.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleSync}
              disabled={isSyncing}
              size="lg"
              className="w-full"
            >
              {isSyncing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Sync Orders
                </>
              )}
            </Button>

            {syncResult && (
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  {syncResult.success ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <AlertCircle className="h-6 w-6 text-destructive" />
                  )}
                  <span>Resultado da Sincronização</span>
                </div>

                <div className="space-y-2 bg-muted p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total de Ordens:</span>
                    <span className="font-semibold">{syncResult.total_orders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sincronizadas:</span>
                    <span className="font-semibold text-green-600">{syncResult.synced}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ignoradas (já existentes):</span>
                    <span className="font-semibold">{syncResult.skipped}</span>
                  </div>
                  {syncResult.errors && syncResult.errors.length > 0 && (
                    <div className="mt-4 space-y-1">
                      <span className="text-destructive font-semibold">Erros:</span>
                      {syncResult.errors.map((error: string, index: number) => (
                        <div key={index} className="text-sm text-destructive ml-2">
                          • {error}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Button
          variant="outline"
          onClick={() => navigate('/admin/authorized-buyers')}
        >
          Ver Compradores Autorizados
        </Button>
      </div>
    </div>
  );
}
