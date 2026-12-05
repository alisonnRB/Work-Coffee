<div align="center">

# ☕ WorkCoffee

**Site institucional de uma cafeteria-coworking onde o cliente paga pelo tempo no espaço: cardápio filtrável, planos por hora e contato.**

[![Demo](https://img.shields.io/badge/demo-online-2ea44f?style=for-the-badge&logo=vercel)](https://work-coffee.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**[🔗 Ver o site no ar](https://work-coffee.vercel.app/)**

</div>

> Projeto demonstrativo: nenhuma compra, cobrança, inscrição ou mensagem é real. Contatos, preços e itens do cardápio são fictícios.

---

## 🎯 Propósito

Muita gente trabalha ou estuda em cafeterias, mas o ambiente nem sempre ajuda: barulho, pressa para liberar a mesa, nenhuma tomada livre. A **WorkCoffee** é o conceito de uma cafeteria pensada para isso: o cliente paga pelo **tempo de uso do espaço** (R$ 5,00/h) e encontra um lugar silencioso e confortável para produzir.

O site precisava explicar um modelo de negócio pouco comum de forma clara e convidativa, e por isso cada página responde a uma dúvida do visitante: o que é, como funciona, o que tem para comer e quanto custa.

## ✨ Funcionalidades

- **Home** com a proposta da cafeteria e chamadas para as outras páginas.
- **Sobre** com a missão e o ambiente.
- **Cardápio** de cafés, bebidas e comidas com **filtro por tipo**, cada um com sua própria URL.
- **Planos** com o modelo de cobrança por hora.
- **Contato** com formulário (simulado) e **newsletter** no rodapé.

## 💡 Destaques técnicos

- **Geração estática (SSG)** das páginas do cardápio com `generateStaticParams` e `dynamicParams = false`: cada categoria vira uma página HTML pronta no build, e qualquer outra rota retorna 404.
- **Conteúdo separado da interface**: o cardápio fica em um único módulo de dados (`src/script/menu.js`), e os componentes só o renderizam.
- **Componentes organizados por página** (`AboutPageComponents`, `MenuPageComponents`, `PlansPageComponents`…), facilitando a manutenção.
- **Metadados por página** com a API `metadata` do App Router.
- **Docker** com alvos de desenvolvimento (hot reload) e produção.

## 🛠️ Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 16 (App Router, SSG), React 19 |
| Estilo | Tailwind CSS 4 |
| Qualidade | ESLint 9 |
| Infra | Docker, Docker Compose, Vercel |

## 🚀 Como executar

### Com Docker

```bash
docker compose up --build -d                  # produção em http://localhost:3000
docker compose --profile dev up --build dev   # desenvolvimento com hot reload
docker compose down                           # parar
```

Depois de alterar dependências no modo dev, recrie o volume: `docker compose --profile dev up --build -V dev`. Para usar outra porta: `PORT=8080 docker compose up --build -d`.

### Sem Docker (Node.js 20.9+)

```bash
git clone https://github.com/alisonnRB/Work-Coffee.git
cd Work-Coffee
npm install
npm run dev   # http://localhost:3000
```

## 📁 Estrutura

```
src/
├── app/
│   ├── about/      # Sobre
│   ├── contact/    # Contato
│   ├── menu/       # Cardápio e menu/[type] (gerado estaticamente)
│   ├── plans/      # Planos
│   └── page.js     # Home
├── components/     # Componentes agrupados por página
└── script/         # Dados do cardápio
```

## 🗺️ Próximos passos

- Reserva de mesas e horários.
- Cardápio e planos gerenciados por um CMS.
- Testes com Jest e React Testing Library.

## 👤 Autor

Desenvolvido por **Álison De Rozado Batista**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alisonrbatista/)
[![Portfólio](https://img.shields.io/badge/Portf%C3%B3lio-111111?style=flat-square&logo=vercel&logoColor=white)](https://new-portifolio-iota.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/alisonnRB)
