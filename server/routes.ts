import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertSurveyRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.json({ success: true, contact });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid form data" 
      });
    }
  });

  // Survey request submission
  app.post("/api/survey", async (req, res) => {
    try {
      const validatedData = insertSurveyRequestSchema.parse(req.body);
      const surveyRequest = await storage.createSurveyRequest(validatedData);
      res.json({ success: true, surveyRequest });
    } catch (error) {
      console.error("Survey request error:", error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid form data" 
      });
    }
  });

  // Get contacts (for admin)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ 
        error: "Failed to retrieve contacts" 
      });
    }
  });

  // Get survey requests (for admin)
  app.get("/api/survey-requests", async (req, res) => {
    try {
      const surveyRequests = await storage.getSurveyRequests();
      res.json(surveyRequests);
    } catch (error) {
      console.error("Get survey requests error:", error);
      res.status(500).json({ 
        error: "Failed to retrieve survey requests" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
