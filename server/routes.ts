import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { checkDatabaseHealth } from "./database";

const contactFormSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  serviceRequired: z.string().min(1),
  message: z.string().min(10),
});

const bookingFormSchema = z.object({
  serviceType: z.string().min(1),
  vehicleType: z.string().min(1),
  pickupLocation: z.string().min(1),
  dropLocation: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      // Create mailto link for contact form
      const subject = encodeURIComponent(`New Contact Form Submission from ${validatedData.firstName} ${validatedData.lastName}`);
      const body = encodeURIComponent(`
New Contact Form Submission

Name: ${validatedData.firstName} ${validatedData.lastName}
Email: ${validatedData.email}
Phone: ${validatedData.phone}
Service Required: ${validatedData.serviceRequired}
Message: ${validatedData.message}

---
This message was sent from the Krishna Cabs website contact form.
      `);
      
      const mailtoUrl = `mailto:bookings@krishnacabpvtltd.com?subject=${subject}&body=${body}`;
      
      console.log("Contact form submission:", validatedData);
      console.log("Mailto URL:", mailtoUrl);
      
      res.json({ 
        success: true, 
        message: "Thank you for your message! We will contact you shortly.",
        mailtoUrl: mailtoUrl
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ 
        success: false, 
        message: "Invalid form data. Please check your inputs." 
      });
    }
  });

  // Booking form submission
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = bookingFormSchema.parse(req.body);
      
      // Create mailto link for booking form
      const subject = encodeURIComponent(`New Booking Request - ${validatedData.serviceType}`);
      const body = encodeURIComponent(`
New Booking Request

Service Type: ${validatedData.serviceType}
Vehicle Type: ${validatedData.vehicleType}
Pickup Location: ${validatedData.pickupLocation}
Drop Location: ${validatedData.dropLocation}
Date: ${validatedData.date}
Time: ${validatedData.time}

---
This message was sent from the Krishna Cabs website booking form.
      `);
      
      const mailtoUrl = `mailto:bookings@krishnacabpvtltd.com?subject=${subject}&body=${body}`;
      
      console.log("Booking form submission:", validatedData);
      console.log("Mailto URL:", mailtoUrl);
      
      res.json({ 
        success: true, 
        message: "Thank you for your booking request! We will contact you shortly with available options.",
        mailtoUrl: mailtoUrl
      });
    } catch (error) {
      console.error("Booking form error:", error);
      res.status(400).json({ 
        success: false, 
        message: "Invalid booking data. Please check your inputs." 
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", async (req, res) => {
    try {
      const dbHealth = await checkDatabaseHealth();
      
      res.json({ 
        status: "OK", 
        timestamp: new Date().toISOString(),
        database: dbHealth,
        environment: process.env.NODE_ENV || 'development'
      });
    } catch (error) {
      res.status(500).json({ 
        status: "ERROR", 
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
