import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import { serviceOptions } from "../config.js";

const budgets = ["Not sure yet", "Under $500", "$500 to $2,000", "$2,000 to $5,000", "$5,000 or more"];

export default function ContactForm() {
  const [params] = useSearchParams();
  const preset = params.get("service");
  const initialService = serviceOptions.includes(preset) ? preset : serviceOptions[0];

  const empty = { name: "", email: "", service: initialService, budget: budgets[0], message: "" };
  const [form, setForm] = useState(empty);
  const [state, setState] = useState({ status: "idle", text: "" });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending", text: "" });
    try {
      const res = await api.sendInquiry(form);
      setState({ status: "success", text: res.message });
      setForm(empty);
    } catch (err) {
      setState({ status: "error", text: err.message });
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Your name
        <input name="name" value={form.name} onChange={update} autoComplete="name" required />
      </label>
      <label>
        Email address
        <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required />
      </label>
      <div className="form-row">
        <label>
          What do you need?
          <select name="service" value={form.service} onChange={update}>
            {serviceOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>
          Budget
          <select name="budget" value={form.budget} onChange={update}>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
      </div>
      <label>
        Tell me about your project
        <textarea name="message" rows="6" value={form.message} onChange={update} required />
      </label>

      <button className="btn" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending..." : "Send message"}
      </button>

      {state.status === "success" && <p className="notice ok" role="status">{state.text}</p>}
      {state.status === "error" && <p className="notice bad" role="alert">{state.text}</p>}
    </form>
  );
}
