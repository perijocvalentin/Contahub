import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "./firebaseConfig"; // verifică că ai firebaseConfig.ts în același folder src/

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Cont creat! Te poți autentifica acum.");
        setIsRegister(false);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "/";
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">
          {isRegister ? "Înregistrare" : "Autentificare"}
        </h1>

        {error && <p className="text-red-500 mb-2 text-center">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Parolă"
          className="w-full border p-2 mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
        >
          {isRegister ? "Creează cont" : "Autentificare"}
        </button>

        <p className="text-sm mt-4 text-center">
          {isRegister ? "Ai deja cont?" : "Nu ai cont?"}{" "}
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-500 underline hover:text-blue-700"
          >
            {isRegister ? "Autentifică-te" : "Înregistrează-te"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;
// Compare this snippet from src/App.tsx: