import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSupabase } from "@/lib/supabase";

export type Ticket = {
  id: string;
  ticketId: string;
  type: string;
  unit: string;
  building: string;
  status: string;
  urgency: string;
  description: string;
  createdAt: string;
};

export type InsertTicket = Omit<Ticket, "id" | "createdAt" | "ticketId">;

export function useTickets() {
  return useQuery<Ticket[]>({
    queryKey: ["tickets"],
    queryFn: async () => {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false });
        
      if (error) throw new Error(error.message);
      
      return data.map((d: any) => ({
        id: d.id,
        ticketId: d.ticket_id,
        type: d.type,
        unit: d.unit,
        building: d.building,
        status: d.status,
        urgency: d.urgency,
        description: d.description,
        createdAt: d.created_at,
      }));
    },
  });
}

export function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertTicket) => {
      const supabase = getSupabase();
      // Generate a ticket ID
      const ticketId = `FLT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      
      const { data: newTicket, error } = await supabase
        .from("tickets")
        .insert({
          ticket_id: ticketId,
          type: data.type,
          unit: data.unit,
          building: data.building,
          status: data.status,
          urgency: data.urgency,
          description: data.description,
        })
        .select()
        .single();
        
      if (error) throw new Error(error.message);
      return newTicket;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
}

export function useUpdateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Ticket> }) => {
      const supabase = getSupabase();
      
      const updateData: any = {};
      if (data.status) updateData.status = data.status;
      if (data.urgency) updateData.urgency = data.urgency;
      if (data.description) updateData.description = data.description;
      
      const { data: updated, error } = await supabase
        .from("tickets")
        .update(updateData)
        .eq("ticket_id", id)
        .select()
        .single();
        
      if (error) throw new Error(error.message);
      return updated;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
}
