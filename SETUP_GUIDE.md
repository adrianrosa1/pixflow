# Setup Guide - PixFlow

## Instalacao Local

### 1. Clonar o Repositorio
```bash
git clone https://github.com/adrianrosa1/pixflow.git
cd pixflow
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Configurar Variaveis de Ambiente
```bash
cp .env.example .env.local
# Edite .env.local com suas chaves
```

### 4. Iniciar em Desenvolvimento
```bash
npm run dev
```

Acesse: http://localhost:3000

## Estrutura do Projeto

```
pixflow/
├── components/        # Componentes React
├── app/              # Next.js App Router
├── pages/            # API Routes
├── styles/           # CSS Global
├── public/           # Assets Estaticos
├── utils/            # Utilidades
├── types/            # TypeScript Types
├── package.json      # Dependencias
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── .env.example
```

## Arquivos Criados

✅ package.json - Dependencias (React, Next, Framer, Three.js)
✅ next.config.js - Config Next.js
✅ tailwind.config.js - Design System Ultra Premium
✅ .env.example - Exemplo de variaveis
✅ FEATURES.md - Features da plataforma
✅ API_ENDPOINTS.md - Endpoints e Modelos DB
✅ README.md - Documentacao principal

## Tecnologias

**Frontend:**
- Next.js 14
- - React 18
  - - Framer Motion
    - - Three.js
      - - Tailwind CSS
        - - TypeScript
         
          - **Backend:**
          - - Node.js
            - - Express
              - - PostgreSQL
                - - JWT Auth
                 
                  - **DevOps:**
                  - - Docker
                    - - GitHub Actions
                      - - Vercel (Deploy)
                       
                        - ## Proximos Passos
                       
                        - 1. Criar componentes React (Wallet, Transactions, etc)
                          2. 2. Implementar API Backend
                             3. 3. Configurar Banco de Dados
                                4. 4. Integrar Pagamentos (Stripe)
                                   5. 5. Implementar Motion Graphics
                                      6. 6. Deploy em Producao
                                        
                                         7. ## Suporte
                                        
                                         8. Email: adrianrosa1@pixflow.com.br
                                         9. GitHub: https://github.com/adrianrosa1/pixflow
