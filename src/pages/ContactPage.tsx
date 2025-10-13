import { useState, FormEvent } from "react";
import { Layout } from "../components/layout/Layout";
import { Section, SectionTitle } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { siteContent } from "../content/site-content";
import { Mail, Phone, MapPin } from "lucide-react";

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Layout>
      <section
        className="py-24 -mt-20 pt-44"
        style={{
          background:
            "linear-gradient(135deg, #0A1828 0%, #051018 50%, #0A1828 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 font-bold text-4xl md:text-5xl text-white">
            Get in Touch
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-white">
            Have questions about protecting your critical infrastructure? Our
            team is here to help.
          </p>
        </div>
      </section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionTitle>Contact Information</SectionTitle>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-saudi-green">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-primary-navy">
                    Office Location
                  </h3>
                  <p className="text-base text-gray-600">
                    {siteContent.company.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-saudi-green">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-primary-navy">
                    Email
                  </h3>
                  <p className="text-base text-gray-600">
                    {siteContent.company.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-saudi-green">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-primary-navy">
                    Phone
                  </h3>
                  <p className="text-base text-gray-600">
                    {siteContent.company.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};
