import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Phone, Download, Code2, Database, Globe, Server } from "lucide-react";
import { toast } from "sonner";
import profilePhoto from "@/assets/profile-photo.jpg";
import emailjs from "emailjs-com";
import React, { useState } from "react";

const Index = () => {
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

 const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  emailjs
    .send(
      "service_2ghomp6",   // 🔹 replace with your actual SERVICE ID
      "template_pjrbi2o",  // 🔹 replace with your TEMPLATE ID
      {
        name,
        email,
        message,
      },
      "MXgc3jSrl0iTwM9yc"     // 🔹 replace with your PUBLIC KEY
    )
    .then(() => {
      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    })
    .catch((error) => {
      toast.error("Failed to send message. Try again later.");
      console.error("EmailJS Error:", error);
    });
};


  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Portfolio
          </h1>
          <div className="flex gap-6">
            <button onClick={() => scrollToSection('about')} className="text-foreground hover:text-primary transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-foreground hover:text-primary transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="container mx-auto px-4 text-center relative z-10 animate-fade-in">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50 animate-pulse" />
              <img 
                src={profilePhoto} 
                alt="Profile Photo" 
                className="relative w-48 h-48 rounded-full object-cover border-4 border-primary/30 shadow-2xl shadow-primary/20"
              />
            </div>
          </div>
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-primary text-sm font-medium">Available for Opportunities</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            [Polu Praveen Kumar]
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
            Aspiring Java Full Stack Developer
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Building the future, one line of code at a time. Currently mastering full-stack development at Pentagon Space.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all animate-glow"
            >
               <a href="/resume.pdf" download="Praveen_Kumar_Resume.pdf">
              <Download className="mr-2 h-5 w-5" />
                Download Resume
               </a>
            
            </Button>
            

            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-primary/50 hover:bg-primary/10 transition-all"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

{/* About Section */}
<section
  id="about"
  className="py-20 px-4 relative overflow-hidden"
>
  {/* Flipped Gradient Background */}
  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-background/80 to-accent/10" />
  
  <div className="container mx-auto max-w-6xl relative z-10">
    {/* About Me Heading */}
    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
      About Me
    </h2>

    <div className="animate-fade-in-up space-y-8">
      {/* About Text */}
      <div className="text-center md:text-left">
        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
          I'm a passionate aspiring software engineer currently pursuing an intensive Java Full Stack Course at
          <span className="text-primary font-semibold"> Pentagon Space, BTM Branch</span>.
        </p>
        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
          My journey in software development is driven by curiosity and a constant desire to learn.
          I thrive on solving complex problems and building applications that make a difference.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          With hands-on experience in modern technologies and a commitment to continuous improvement,
          I'm ready to contribute to innovative projects and grow as a developer.
        </p>
      </div>

      {/* Tech Stack Section */}
      <div className="pt-16">
        {/* Centered Tech Stack Heading with Same Gradient */}
        <h3 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
          Tech Stack
        </h3>

        <div className="space-y-10">
          {/* Programming Languages */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary" /> Programming Languages
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkillCard icon={<Code2 />} name="Java" color="text-primary" />
              <SkillCard icon={<Code2 />} name="JavaScript" color="text-accent" />
            </div>
          </div>

          {/* Frameworks */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
              <Server className="h-5 w-5 text-accent" /> Frameworks
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkillCard icon={<Server />} name="Spring (Learning)" color="text-primary" />
              <SkillCard icon={<Server />} name="Servlets" color="text-accent" />
              <SkillCard icon={<Server />} name="JSP" color="text-primary" />
            </div>
          </div>

          {/* Web Technologies */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" /> Web Technologies
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkillCard icon={<Globe />} name="HTML" color="text-primary" />
              <SkillCard icon={<Globe />} name="CSS" color="text-accent" />
              <SkillCard icon={<Globe />} name="React JS" color="text-primary" />
            </div>
          </div>

          {/* Databases */}
          <div>
            <h4 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
              <Database className="h-5 w-5 text-accent" /> Databases
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkillCard icon={<Database />} name="MySQL" color="text-primary" />
              <SkillCard icon={<Database />} name="SQL" color="text-accent" />
              <SkillCard icon={<Server />} name="JDBC" color="text-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>




      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">

             <ProjectCard
              title="Online Banking Management System"
              description="A web-based task management application with CRUD operations. Built using Java backend with Servlets and a dynamic frontend with JavaScript."
              tech={["Java", "JavaScript", "SQL", "Servlets"]}
              githubUrl="https://github.com/p-praveenkumar/UnityBankProject"
              liveUrl="#"
            />
            <ProjectCard
              title="E-Commerce Platform"
              description="A full-stack e-commerce application built with Java, Servlets, and JDBC. Features include user authentication, product management, and shopping cart functionality."
              tech={["Java", "Servlets", "JDBC", "SQL", "HTML/CSS"]}
              githubUrl="https://github.com/p-praveenkumar/UnityBankProject"
              liveUrl="#"
            />
           
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
            Get In Touch
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 animate-slide-in-left">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                <a href="mailto:polupraveen43@gmail.com">polupraveen43@gmail.com</a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                <a href="tel:+91 9160824625">+91 9160824625</a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
                <a href="https://github.com/p-praveenkumar" target="_blank" rel="noopener noreferrer">
                  GitHub Profile
                </a>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <a href="https://www.linkedin.com/in/praveen-kumar-polu-b488b4372" target="_blank" rel="noopener noreferrer">
                  LinkedIn Profile
                </a>
              </div>
              <Button className="mt-6 bg-primary hover:bg-primary/90">
                <Download className="mr-2 h-4 w-4" />
                       <a href="/resume.pdf" download="Praveen_Kumar_Resume.pdf">
                Download Resume
                </a>
              </Button>
            </div>
            <div className="animate-slide-in-right">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <Input 
                    placeholder="Your Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                    className="bg-background border-border"
                  />
                </div>
                <div>
                  <Input 
                    type="email" 
                    placeholder="Your Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                    className="bg-background border-border"
                  />
                </div>
                <div>
                  <Textarea 
                    placeholder="Your Message" 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required 
                    rows={5}
                    className="bg-background border-border"
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 [Polu Praveen Kumar]. Built with passion and code.</p>
        </div>
      </footer>
    </div>
  );
};

const SkillCard = ({ icon, name, color }: { icon: React.ReactNode; name: string; color: string }) => (
  <Card className="p-6 hover:scale-105 transition-transform cursor-pointer bg-card/50 border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20">
    <div className={`${color} mb-3`}>{icon}</div>
    <h4 className="font-semibold text-foreground">{name}</h4>
  </Card>
);

const ProjectCard = ({ 
  title, 
  description, 
  tech, 
  githubUrl, 
  liveUrl 
}: { 
  title: string; 
  description: string; 
  tech: string[]; 
  githubUrl: string; 
  liveUrl: string;
}) => (
  <Card className="overflow-hidden hover:scale-105 transition-transform bg-card border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
    <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
      <Code2 className="h-20 w-20 text-primary opacity-50" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t, i) => (
          <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" size="sm" asChild className="border-primary/50 hover:bg-primary/10">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </a>
        </Button>
        {/* <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer">
            <Globe className="mr-2 h-4 w-4" />
            Live Demo
          </a>
        </Button> */}
      </div>
    </div>
  </Card>
);

export default Index;
