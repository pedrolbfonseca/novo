import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Loader2, Plus, Search, RefreshCw } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

interface AuthorizedBuyer {
  id: string;
  email: string;
  pack_type: string;
  order_id: string;
  order_name: string | null;
  product_title: string | null;
  created_at: string;
}

const addBuyerSchema = z.object({
  email: z.string().email('Invalid email'),
  pack_type: z.enum(['starter', 'all-in-one', 'vip-diamond']),
  order_id: z.string().min(1, 'Order ID is required'),
  order_name: z.string().optional(),
  product_title: z.string().optional(),
});

type AddBuyerForm = z.infer<typeof addBuyerSchema>;

const AdminAuthorizedBuyers = () => {
  const navigate = useNavigate();
  const [buyers, setBuyers] = useState<AuthorizedBuyer[]>([]);
  const [filteredBuyers, setFilteredBuyers] = useState<AuthorizedBuyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AddBuyerForm>({
    resolver: zodResolver(addBuyerSchema),
    defaultValues: {
      email: '',
      pack_type: 'starter',
      order_id: '',
      order_name: '',
      product_title: '',
    },
  });

  useEffect(() => {
    checkOwnerAccess();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = buyers.filter(
        (buyer) =>
          buyer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          buyer.order_id.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBuyers(filtered);
    } else {
      setFilteredBuyers(buyers);
    }
  }, [searchTerm, buyers]);

  const checkOwnerAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        toast.error('You need to be logged in');
        navigate('/auth');
        return;
      }

      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .single();

      if (roleError || roleData?.role !== 'owner') {
        toast.error('Access denied. Only owners can access this page.');
        navigate('/');
        return;
      }

      setIsOwner(true);
      await fetchBuyers();
    } catch (error) {
      console.error('Error checking access:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchBuyers = async () => {
    try {
      const { data, error } = await supabase
        .from('authorized_buyers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setBuyers(data || []);
      setFilteredBuyers(data || []);
    } catch (error) {
      console.error('Error fetching buyers:', error);
      toast.error('Erro ao carregar compradores autorizados');
    }
  };

  const onSubmit = async (values: AddBuyerForm) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('authorized_buyers')
        .insert([
          {
            email: values.email,
            pack_type: values.pack_type,
            order_id: values.order_id,
            order_name: values.order_name || `${values.pack_type} Manual Access`,
            product_title: values.product_title || `${values.pack_type} Pack`,
          },
        ]);

      if (error) throw error;

      toast.success('Comprador autorizado adicionado com sucesso!');
      form.reset();
      setIsDialogOpen(false);
      await fetchBuyers();
    } catch (error: any) {
      console.error('Error adding buyer:', error);
      toast.error(error.message || 'Erro ao adicionar comprador autorizado');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPackBadgeVariant = (packType: string): "default" | "secondary" | "destructive" => {
    switch (packType) {
      case 'vip-diamond':
        return 'destructive';
      case 'all-in-one':
        return 'default';
      default:
        return 'secondary';
    }
  };

  const getPackLabel = (packType: string): string => {
    switch (packType) {
      case 'vip-diamond':
        return 'VIP Diamond';
      case 'all-in-one':
        return 'All-in-One';
      case 'starter':
        return 'Starter';
      default:
        return packType;
    }
  };

  if (loading || !isOwner) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Compradores Autorizados</h1>
            <p className="text-muted-foreground mt-2">
              Gerencie todos os acessos VIP autorizados
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/admin/sync-orders')}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Sincronizar Ordens
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Novo
                </Button>
              </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Adicionar Comprador Autorizado</DialogTitle>
                <DialogDescription>
                  Adicione manualmente um novo comprador autorizado
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="cliente@exemplo.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pack_type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Pacote</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o pacote" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="starter">Starter</SelectItem>
                            <SelectItem value="all-in-one">All-in-One</SelectItem>
                            <SelectItem value="vip-diamond">VIP Diamond</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="order_id"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Order ID</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="MANUAL-VIP-123456" 
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="order_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome do Pedido (Opcional)</FormLabel>
                        <FormControl>
                          <Input placeholder="VIP Diamond Manual Access" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="product_title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Título do Produto (Opcional)</FormLabel>
                        <FormControl>
                          <Input placeholder="VIP Diamond Pack" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Adicionar
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pesquisar</CardTitle>
            <CardDescription>
              Busque por email ou order ID
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Pesquisar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total: {filteredBuyers.length} compradores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Pacote</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Data de Criação</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBuyers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        Nenhum comprador encontrado
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredBuyers.map((buyer) => (
                      <TableRow key={buyer.id}>
                        <TableCell className="font-medium">{buyer.email}</TableCell>
                        <TableCell>
                          <Badge variant={getPackBadgeVariant(buyer.pack_type)}>
                            {getPackLabel(buyer.pack_type)}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{buyer.order_id}</TableCell>
                        <TableCell>
                          {new Date(buyer.created_at).toLocaleDateString('pt-BR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAuthorizedBuyers;
