import { useState } from "react";

export default function UserForm() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);

  const validate = () => {
    let e = {};
    if (!formData.name.trim()) e.name = "Name required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (validate()) alert("Form Submitted");
  };

  return (
    <form onSubmit={submit} className="p-4 border mt-4">
      <input placeholder="Name"
        onChange={e => setFormData({ ...formData, name: e.target.value })} />
      {errors.name && <p>{errors.name}</p>}

      <input placeholder="Email"
        onChange={e => setFormData({ ...formData, email: e.target.value })} />
      {errors.email && <p>{errors.email}</p>}

      <input
        type={show ? "text" : "password"}
        placeholder="Password"
        onChange={e => setFormData({ ...formData, password: e.target.value })}
      />
      <button type="button" onClick={() => setShow(!show)}>Show</button>

      <button type="submit">Submit</button>
    </form>
  );
}
