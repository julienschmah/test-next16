"use client";
import Input from "@/app/components/form/input/InputField";
import Label from "@/app/components/form/Label";
import Button from "@/app/components/ui/button/Button";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-md">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Email enviado!
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-sm text-gray-700">
            Enviamos um link de recuperação para:<br />
            <span className="font-semibold text-gray-900">{email}</span>
          </p>
        </div>

        <Button className="w-full py-3 font-semibold tracking-wide !text-gray-900" size="md" variant="primary">
          Voltar ao login
        </Button>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Não recebeu o email?{" "}
            <button
              onClick={() => setSubmitted(false)}
              className="font-semibold text-brand-500 hover:text-brand-600 transition-colors"
            >
              Tentar novamente
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Esqueceu a senha?
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Digite seu email para receber instruções de recuperação
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="email" className="text-gray-700 font-semibold text-sm mb-2 block">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input 
            id="email"
            type="email"
            placeholder="Digite seu email:" 
            className="mt-0 bg-blue-50 border-blue-200 focus:border-blue-400 focus:ring-blue-500/10 rounded-lg"
          />
          <p className="text-xs text-gray-500 mt-2">
            OBS: Enviaremos um link ao seu email
          </p>
        </div>

        <Button 
          className="w-full mt-8 py-3 font-semibold tracking-wide rounded-lg shadow-md hover:shadow-lg transition-shadow !text-gray-900" 
          size="md" 
          variant="primary"
        >
          Enviar instruções
        </Button>
      </form>

      <div className="mt-12 text-center">
        <Link
          href="/login"
          className="text-sm text-gray-500 hover:text-brand-500 transition-colors font-medium"
        >
          Voltar ao login
        </Link>
      </div>
    </div>
  );
}
