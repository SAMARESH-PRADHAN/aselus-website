import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/config/company";
import { categories } from "@/data/categories";

// Embed URL taken from Google Maps → Share → Embed a map (src="..." value only)
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.438939856875!2d85.80242617502154!3d20.240622781218878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a700e3aaaaab%3A0x67e53e369e22813e!2sAselus%20Enterprises%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1796843884278!5m2!1sen!2sin";

// Your short Google Maps link (opens the exact listing)
const MAP_LINK_URL = "https://maps.app.goo.gl/jbDDFvvrx2vGdKxt6";
const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^\+?[0-9 ()-]{8,20}$/, "Use digits, spaces, brackets or a leading +."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email address is too long."),
  organization: z.string().trim().max(120, "Organization must be 120 characters or fewer."),
  requirement: z
    .string()
    .trim()
    .min(1, "Choose a product requirement.")
    .max(80, "Requirement must be 80 characters or fewer."),
  quantity: z
    .string()
    .trim()
    .max(8, "Quantity is too long.")
    .refine(
      (value) => value === "" || (/^\d+$/.test(value) && Number(value) > 0),
      "Enter a positive whole quantity.",
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

type EnquiryFields = z.infer<typeof enquirySchema>;

export function ContactSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const candidate: EnquiryFields = {
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      requirement: String(formData.get("requirement") ?? ""),
      quantity: String(formData.get("quantity") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const parsed = enquirySchema.safeParse(candidate);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field]) nextErrors[field] = issue.message;
      });
      setErrors(nextErrors);
      setSubmittedName("");
      return;
    }
    setErrors({});
    setSubmittedName(parsed.data.fullName);
    const text = [
      `New enquiry from Aselus website`,
      `Name: ${parsed.data.fullName}`,
      `Phone: ${parsed.data.phone}`,
      `Email: ${parsed.data.email}`,
      parsed.data.organization ? `Organisation: ${parsed.data.organization}` : "",
      `Requirement: ${parsed.data.requirement}`,
      parsed.data.quantity ? `Quantity: ${parsed.data.quantity}` : "",
      `Message: ${parsed.data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
  };

  const fieldError = (name: string) =>
    errors[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <section className="contact-section page-gutter" id="contact" aria-labelledby="contact-heading">
      <div className="section-wrap">
        <div className="contact-heading reveal">
          <span className="eyebrow">Start a conversation</span>
          <h2 className="section-heading" id="contact-heading">
            Let's build something <em>custom.</em>
          </h2>
        </div>
        <div className="contact-grid">
          <div className="contact-details reveal">
            <div className="contact-detail">
              <span className="contact-icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Address</h3>
                <a
                 href={MAP_LINK_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  {company.address.street}
                  <br />
                  {company.address.city}
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Phone</h3>
                 <a href={company.phone2Link}>
  {company.phone2}
</a><br />
                <a href={company.phoneLink}>{company.phone}</a>
               
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Managing Director &amp; Owner</h3>
                <p>{company.ownerName}</p>
              </div>
            </div>
            <div className="social-row" aria-label="Social media">
              {company.socialLinks.instagram !== "#" && (
                <a
                  className="social-link"
                  href={company.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <Instagram size={17} aria-hidden="true" />
                </a>
              )}
              {company.socialLinks.facebook !== "#" && (
                <a
                  className="social-link"
                  href={company.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <Facebook size={17} aria-hidden="true" />
                </a>
              )}
              {company.socialLinks.twitter !== "#" && (
                <a
                  className="social-link"
                  href={company.socialLinks.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  title="Twitter"
                >
                  <Twitter size={17} aria-hidden="true" />
                </a>
              )}
              <a
                className="social-link"
                href={company.socialLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            </div>
           <div className="contact-map">
  <iframe
    title="Aselus Enterprises Pvt Ltd location on Google Maps"
    src={MAP_EMBED_URL}
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
  <a className="contact-map-link" href={MAP_LINK_URL} target="_blank" rel="noreferrer">
    Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
  </a>
</div>
          </div>

          <form className="contact-form reveal reveal-delay-1" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="fullName">Full name *</label>
                <Input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors["fullName"])}
                  aria-describedby={errors["fullName"] ? "fullName-error" : undefined}
                />
                {fieldError("fullName")}
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone number *</label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  required
                  aria-invalid={Boolean(errors["phone"])}
                  aria-describedby={errors["phone"] ? "phone-error" : undefined}
                />
                {fieldError("phone")}
              </div>
              <div className="form-field">
                <label htmlFor="email">Email address *</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  aria-invalid={Boolean(errors["email"])}
                  aria-describedby={errors["email"] ? "email-error" : undefined}
                />
                {fieldError("email")}
              </div>
              <div className="form-field">
                <label htmlFor="organization">Company / organization</label>
                <Input
                  id="organization"
                  name="organization"
                  autoComplete="organization"
                  maxLength={120}
                  aria-invalid={Boolean(errors["organization"])}
                  aria-describedby={errors["organization"] ? "organization-error" : undefined}
                />
                {fieldError("organization")}
              </div>
              <div className="form-field">
                <label htmlFor="requirement">Requirement *</label>
                <select
                  id="requirement"
                  name="requirement"
                  defaultValue=""
                  required
                  aria-invalid={Boolean(errors["requirement"])}
                  aria-describedby={errors["requirement"] ? "requirement-error" : undefined}
                >
                  <option value="" disabled>
                    Select a product
                  </option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                  <option value="Other Custom Product">Other Custom Product</option>
                </select>
                {fieldError("requirement")}
              </div>
              <div className="form-field">
                <label htmlFor="quantity">Estimated quantity</label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  max="99999999"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors["quantity"])}
                  aria-describedby={errors["quantity"] ? "quantity-error" : undefined}
                />
                {fieldError("quantity")}
              </div>
              <div className="form-field form-field-full">
                <label htmlFor="message">Tell us about your requirements *</label>
                <Textarea
                  id="message"
                  name="message"
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors["message"])}
                  aria-describedby={errors["message"] ? "message-error" : undefined}
                />
                {fieldError("message")}
              </div>
            </div>
            <Button className="form-submit" type="submit" size="lg">
              Send enquiry <ArrowUpRight aria-hidden="true" />
            </Button>
            {submittedName ? (
              <div className="form-success" role="status">
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>
                  Thank you, {submittedName}. WhatsApp has been opened with your enquiry—please press
                  Send in WhatsApp to deliver your message to the Aselus team.
                </span>
              </div>
            ) : null}
            <p className="form-note">
              Submitting opens WhatsApp ({company.phone}) with your enquiry pre-filled. Please
              press Send in WhatsApp to complete your message.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
