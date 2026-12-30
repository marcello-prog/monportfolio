import { Mail, Send } from "lucide-react";
import { useState } from "react";
import type { Language } from "../lib/translations";
import { translations } from "../lib/translations";

const CONTACT_EMAIL = "marceltchaptchet93@gmail.com";

const Contact = ({ language }: { language: Language }) => {
  const t = translations[language];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject =
      language === "fr"
        ? `Nouveau message du portfolio de ${name}`
        : `New message from the portfolio of ${name}`;
    const body =
      language === "fr"
        ? `Nom : ${name}\nEmail : ${email}\n\n${message}`
        : `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <section id="Contact" className="p-5 md:px-[15%] pb-16 scroll-mt-24">
      <div
        className="max-w-xl mx-auto card bg-base-200 shadow-lg p-6"
        data-aos="fade-up"
      >
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-6 h-6 text-warning" />
          <h2 className="text-2xl md:text-3xl font-bold">{t["contact.title"]}</h2>
        </div>
        <p className="opacity-70 mb-6">{t["contact.intro"]}</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="form-control">
            <span className="label-text mb-1">{t["contact.name"]}</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t["contact.namePlaceholder"]}
              className="input input-bordered w-full"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">{t["contact.email"]}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="input input-bordered w-full"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-1">{t["contact.message"]}</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t["contact.messagePlaceholder"]}
              className="textarea textarea-bordered w-full"
            />
          </label>

          <button type="submit" className="btn btn-warning bg-warning text-black w-fit px-6 self-start">
            <Send className="w-4 h-4" />
            {t["contact.send"]}
          </button>

          {sent && (
            <p className="text-sm text-success">{t["contact.sentNote"]}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;