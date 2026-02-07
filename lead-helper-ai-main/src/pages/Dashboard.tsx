import { Users, MessageSquare, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const stats = [
  {
    label: "Total de Leads",
    value: "1.284",
    change: "+12%",
    trend: "up",
    icon: Users,
  },
  {
    label: "Conversas Hoje",
    value: "48",
    change: "+8%",
    trend: "up",
    icon: MessageSquare,
  },
  {
    label: "Taxa de Conversão",
    value: "23%",
    change: "+3%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    label: "Tempo Médio Resposta",
    value: "1.2min",
    change: "-15%",
    trend: "down",
    icon: Clock,
  },
];

const recentLeads = [
  {
    id: 1,
    name: "Maria Silva",
    email: "maria@email.com",
    phone: "(11) 99999-1234",
    status: "Novo",
    source: "WhatsApp",
    date: "Há 5 min",
  },
  {
    id: 2,
    name: "João Santos",
    email: "joao@empresa.com",
    phone: "(21) 98888-5678",
    status: "Qualificado",
    source: "Website",
    date: "Há 15 min",
  },
  {
    id: 3,
    name: "Ana Costa",
    email: "ana.costa@gmail.com",
    phone: "(31) 97777-9012",
    status: "Em Contato",
    source: "Instagram",
    date: "Há 1 hora",
  },
  {
    id: 4,
    name: "Carlos Oliveira",
    email: "carlos@startup.io",
    phone: "(41) 96666-3456",
    status: "Novo",
    source: "WhatsApp",
    date: "Há 2 horas",
  },
  {
    id: 5,
    name: "Patricia Lima",
    email: "patricia@corp.com",
    phone: "(51) 95555-7890",
    status: "Convertido",
    source: "Website",
    date: "Há 3 horas",
  },
];

const statusColors: Record<string, string> = {
  Novo: "bg-primary/10 text-primary border-primary/20",
  Qualificado: "bg-accent/10 text-accent border-accent/20",
  "Em Contato": "bg-warning/10 text-warning border-warning/20",
  Convertido: "bg-success/10 text-success border-success/20",
};

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral dos seus leads e conversas
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover-lift glass-card">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl lg:text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="w-10 h-10 rounded-xl stat-gradient flex items-center justify-center">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-4 w-4 text-success" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-success" />
                )}
                <span className="text-sm font-medium text-success">
                  {stat.change}
                </span>
                <span className="text-sm text-muted-foreground">vs. mês anterior</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Leads Table */}
      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Leads Recentes</CardTitle>
          <Badge variant="secondary" className="font-normal">
            Últimas 24h
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead className="hidden lg:table-cell">Telefone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Origem</TableHead>
                  <TableHead className="text-right">Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLeads.map((lead) => (
                  <TableRow key={lead.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {lead.email}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {lead.phone}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={statusColors[lead.status]}
                      >
                        {lead.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground">
                      {lead.source}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {lead.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
