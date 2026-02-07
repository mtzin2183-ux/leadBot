import { useState } from "react";
import { Bot, MessageSquare, Zap, Clock, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function Configuracoes() {
  const [agentConfig, setAgentConfig] = useState({
    name: "Assistente LeadBot",
    greeting: "Olá! 👋 Bem-vindo! Sou o assistente virtual da empresa. Como posso ajudar você hoje?",
    personality: "Seja amigável, profissional e objetivo nas respostas. Use emojis moderadamente para tornar a conversa mais acolhedora.",
    autoReply: true,
    collectLeads: true,
    scheduleAppointments: true,
    responseDelay: 2,
  });

  const handleSave = () => {
    toast.success("Configurações salvas com sucesso!");
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground mt-1">
          Configure seu agente virtual e preferências
        </p>
      </div>

      {/* Agent Configuration */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Agente Virtual IA</CardTitle>
              <CardDescription>
                Configure o comportamento do seu assistente
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="agent-name">Nome do Agente</Label>
              <Input
                id="agent-name"
                value={agentConfig.name}
                onChange={(e) =>
                  setAgentConfig({ ...agentConfig, name: e.target.value })
                }
                placeholder="Ex: Assistente Virtual"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="response-delay">Delay de Resposta (segundos)</Label>
              <Input
                id="response-delay"
                type="number"
                min="0"
                max="10"
                value={agentConfig.responseDelay}
                onChange={(e) =>
                  setAgentConfig({
                    ...agentConfig,
                    responseDelay: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="greeting">Mensagem de Boas-vindas</Label>
            <Textarea
              id="greeting"
              value={agentConfig.greeting}
              onChange={(e) =>
                setAgentConfig({ ...agentConfig, greeting: e.target.value })
              }
              placeholder="Digite a mensagem inicial do agente..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="personality">Personalidade e Instruções</Label>
            <Textarea
              id="personality"
              value={agentConfig.personality}
              onChange={(e) =>
                setAgentConfig({ ...agentConfig, personality: e.target.value })
              }
              placeholder="Descreva como o agente deve se comportar..."
              rows={4}
            />
            <p className="text-xs text-muted-foreground">
              Defina o tom, estilo e comportamento do agente nas conversas
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Agent Features */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Zap className="h-5 w-5 text-accent" />
            </div>
            <div>
              <CardTitle>Funcionalidades</CardTitle>
              <CardDescription>
                Ative ou desative recursos do agente
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="text-base">Resposta Automática</Label>
                <p className="text-sm text-muted-foreground">
                  O agente responde automaticamente às mensagens
                </p>
              </div>
            </div>
            <Switch
              checked={agentConfig.autoReply}
              onCheckedChange={(checked) =>
                setAgentConfig({ ...agentConfig, autoReply: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="text-base">Captação de Leads</Label>
                <p className="text-sm text-muted-foreground">
                  Coleta informações de contato durante a conversa
                </p>
              </div>
            </div>
            <Switch
              checked={agentConfig.collectLeads}
              onCheckedChange={(checked) =>
                setAgentConfig({ ...agentConfig, collectLeads: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="text-base">Agendamento Automático</Label>
                <p className="text-sm text-muted-foreground">
                  Permite agendar reuniões e compromissos
                </p>
              </div>
            </div>
            <Switch
              checked={agentConfig.scheduleAppointments}
              onCheckedChange={(checked) =>
                setAgentConfig({ ...agentConfig, scheduleAppointments: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2">
          <Save className="h-4 w-4" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
}
