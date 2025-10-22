import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-24" data-testid="section-contact">
      <div className="max-w-2xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground" data-testid="text-contact-heading">
          Contact
        </h2>
        <Card
          className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-8 rounded-2xl"
          style={{
            boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
          }}
          data-testid="card-contact"
        >
          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            id="form"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="access_key" value="1a6dc7aa-9a8b-44eb-9707-ce40cc8aa422" />
            <input type="hidden" name="subject" value="New Submission from Web3Forms" />
            <input type="hidden" name="from_name" value="Desired777 Portfolio" />
            <input type="hidden" name="redirect" value="https://web3forms.com/success" />
            <input type="checkbox" name="botcheck" style={{ display: "none" }} />
            
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-white/40 transition-all duration-300"
                  style={{
                    backdropFilter: "blur(10px)",
                  }}
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-white/40 transition-all duration-300"
                  style={{
                    backdropFilter: "blur(10px)",
                  }}
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  required
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-white/40 transition-all duration-300 resize-none"
                  style={{
                    backdropFilter: "blur(10px)",
                  }}
                  data-testid="input-message"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full rounded-xl bg-white/20 hover:bg-white/30 text-foreground border border-white/20"
                data-testid="button-submit"
              >
                Submit Form
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
