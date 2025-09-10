import { useState } from "react";
import './App.css';


type FormData = {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  cpf: string;
  telefone: string;
  cep: string;
  endereco: string;
};

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    cpf: "",
    telefone: "",
    cep: "",
    endereco: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Formata CPF automaticamente no input
  function formatCPF(value: string) {
    return value
      .replace(/\D/g, "") // remove tudo que não é número
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  // Formata telefone celular (99) 99999-9999
  function formatTelefone(value: string) {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .slice(0, 15);
  }

  // Formata CEP 99.999-999
  function formatCEP(value: string) {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1-$2")
      .slice(0, 10);
  }

  // Função para validar CPF (retorna true se válido)
  function validarCPF(cpf: string) {
    // Remove máscara
    cpf = cpf.replace(/\D/g, "");

    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false; // todos os dígitos iguais invalidam

    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9))) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10))) return false;

    return true;
  }

  // Validação geral do formulário
  function validar() {
    const novosErros: Record<string, string> = {};

    if (!formData.nome.trim()) {
      novosErros.nome = "Nome é obrigatório.";
    }

    if (!formData.email.trim()) {
      novosErros.email = "Email é obrigatório.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      novosErros.email = "Email inválido.";
    }

    if (!formData.cpf.trim()) {
      novosErros.cpf = "CPF é obrigatório.";
    } else if (!validarCPF(formData.cpf)) {
      novosErros.cpf = "CPF inválido.";
    }

    if (!formData.telefone.trim()) {
      novosErros.telefone = "Telefone é obrigatório.";
    } else if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(formData.telefone)) {
      novosErros.telefone = "Telefone deve estar no formato (99) 99999-9999.";
    }

    if (!formData.cep.trim()) {
      novosErros.cep = "CEP é obrigatório.";
    } else if (!/^\d{2}\.\d{3}-\d{3}$/.test(formData.cep)) {
      novosErros.cep = "CEP deve estar no formato 99.999-999.";
    }

    if (!formData.endereco.trim()) {
      novosErros.endereco = "Endereço é obrigatório.";
    }

    if (formData.senha.length < 8) {
      novosErros.senha = "Senha deve ter pelo menos 8 caracteres.";
    }

    if (formData.confirmarSenha !== formData.senha) {
      novosErros.confirmarSenha = "As senhas não coincidem.";
    }

    setErrors(novosErros);

    return Object.keys(novosErros).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    let valorFormatado = value;

    if (name === "cpf") valorFormatado = formatCPF(value);
    if (name === "telefone") valorFormatado = formatTelefone(value);
    if (name === "cep") valorFormatado = formatCEP(value);

    setFormData({
      ...formData,
      [name]: valorFormatado,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (validar()) {
      alert("Cadastro realizado com sucesso!");
      console.log("Dados enviados:", formData);
      // Aqui pode enviar para API ou limpar form, etc.
    }
  }

  return (
    <div className="container">
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>
          Nome:
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Digite seu nome"
          />
          {errors.nome && <p className="error">{errors.nome}</p>}
        </label>

        <label>
          E-mail:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Digite seu e-mail"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </label>

        <label>
          CPF:
          <input
            type="text"
            name="cpf"
            value={formData.cpf}
            onChange={handleChange}
            placeholder="999.999.999-99"
            maxLength={14}
          />
          {errors.cpf && <p className="error">{errors.cpf}</p>}
        </label>

        <label>
          Telefone Celular:
          <input
            type="text"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="(99) 99999-9999"
            maxLength={15}
          />
          {errors.telefone && <p className="error">{errors.telefone}</p>}
        </label>

        <label>
          CEP:
          <input
            type="text"
            name="cep"
            value={formData.cep}
            onChange={handleChange}
            placeholder="99.999-999"
            maxLength={10}
          />
          {errors.cep && <p className="error">{errors.cep}</p>}
        </label>

        <label>
          Endereço:
          <input
            type="text"
            name="endereco"
            value={formData.endereco}
            onChange={handleChange}
            placeholder="Digite seu endereço"
          />
          {errors.endereco && <p className="error">{errors.endereco}</p>}
        </label>

        <label>
          Senha:
          <input
            type="password"
            name="senha"
            value={formData.senha}
            onChange={handleChange}
            placeholder="Digite sua senha"
          />
          {errors.senha && <p className="error">{errors.senha}</p>}
        </label>

        <label>
          Confirmar senha:
          <input
            type="password"
            name="confirmarSenha"
            value={formData.confirmarSenha}
            onChange={handleChange}
            placeholder="Confirme sua senha"
          />
          {errors.confirmarSenha && (
            <p className="error">{errors.confirmarSenha}</p>
          )}
        </label>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
