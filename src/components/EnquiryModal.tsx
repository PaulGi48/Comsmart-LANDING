import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertSurveyRequestSchema, type InsertSurveyRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: string;
}

const serviceOptions = [
  { id: "smart-home", label: "Smart Home Automation" },
  { id: "fire-safety", label: "Fire Prevention Systems" },
  { id: "telecommunications", label: "Telecommunications" },
  { id: "security", label: "Security & Surveillance" }
];

export default function EnquiryModal({ isOpen, onClose, selectedService }: EnquiryModalProps) {
  const { toast } = useToast();
  
  const form = useForm<InsertSurveyRequest>({
    resolver: zodResolver(insertSurveyRequestSchema),
    defaultValues: {
      fullName: "",
      company: "",
      phone: "",
      email: "",
      location: "",
      services: selectedService ? [selectedService] : [],
      projectDetails: ""
    }
  });

  const surveyMutation = useMutation({
    mutationFn: async (data: InsertSurveyRequest) => {
      const response = await apiRequest('POST', '/api/survey', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Survey Request Submitted!",
        description: "We will contact you to schedule your free site survey.",
      });
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit survey request. Please try again.",
        variant: "destructive",
      });
      console.error('Survey request error:', error);
    }
  });

  const onSubmit = (data: InsertSurveyRequest) => {
    surveyMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="enquiry-modal">
        <DialogHeader>
          <DialogTitle data-testid="modal-title">Request Free Site Survey</DialogTitle>
        </DialogHeader>
        
        <div className="glossy-card p-6 rounded-xl border-2 border-brand-dark dark:border-brand-light">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="survey-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name *</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-full-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company/Organization</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-modal-company" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number *</FormLabel>
                    <FormControl>
                      <Input type="tel" {...field} data-testid="input-modal-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address *</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} data-testid="input-modal-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Location *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Address or Area in Lagos" 
                      {...field} 
                      data-testid="input-location"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="services"
              render={() => (
                <FormItem>
                  <FormLabel>Service Interest (Select all that apply)</FormLabel>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {serviceOptions.map((option) => (
                      <FormField
                        key={option.id}
                        control={form.control}
                        name="services"
                        render={({ field }) => {
                          return (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(option.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, option.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== option.id
                                          )
                                        );
                                  }}
                                  data-testid={`checkbox-${option.id}`}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {option.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="projectDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Details</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4} 
                      placeholder="Tell us about your project requirements..." 
                      {...field} 
                      data-testid="textarea-project-details"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                className="flex-1"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-1 bg-gradient-to-r from-brand-red to-brand-blue text-white border-2 border-brand-dark dark:border-brand-light hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
                disabled={surveyMutation.isPending}
                data-testid="button-submit-request"
              >
                {surveyMutation.isPending ? "Submitting..." : "Submit Request"}
              </Button>
            </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
