 # Louro OS Mobile
<p align="left">
  <img src="https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white" alt="Expo 54" />
  <img src="https://img.shields.io/badge/React_Native-0.81.5-20232A?logo=react&logoColor=61DAFB" alt="React Native 0.81.5" />
  <img src="https://img.shields.io/badge/React-19.1-20232A?logo=react&logoColor=61DAFB" alt="React 19.1" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/Supabase-2.76-3FCF8E?logo=supabase&logoColor=white" alt="Supabase JS 2.76" />
</p>
<p>
  Aplicativo desenvolvido com React Native para apoiar fluxos de trabalho em campo e na oficina relacionados a ordens de serviço de manutenção eletromecânica.
   O projeto explora uma interface mobile para navegar entre ordens de serviço e registrar informações de inspeção, ensaios, orçamentos, montagem e pintura.
</p>   
<p>
A ideia do projeto é ser uma versão complementar do sistema de ordens de serviço desktop da Louro, onde através da versão mobile um funcionário responsável pela produção faria a abertura, registro e acompanhamento das ordens de serviço no chão de fábrica, enquanto um administrador pode ter acesso ao acompanhamento e visualização do andamento de cada ordem de serviço pela versão desktop garantindo uma visão geral e estratégica da produção da empresa. 
  
</p>

   Status do projeto: Em desenvolvimento. A autenticação e parte da navegação e das interfaces de formulários estão conectadas à infraestrutura da aplicação. Algumas telas de ordens de serviço ainda utilizam dados de exemplo ou placeholders, e a persistência dos formulários ainda não foi implementada.

Sumário
- Visão geral
- Módulos da aplicação
- Tecnologias utilizadas
- Arquitetura
- Estrutura do projeto
- Como começar
- Variáveis de ambiente
- Configuração do Supabase
- Scripts disponíveis
- Status de implementação
- Segurança
- Roadmap
Visão geral
O Louro Mobile foi concebido em torno do fluxo de trabalho de uma ordem de serviço. Suas telas permitem navegar por uma ordem e acessar diferentes áreas nas quais podem ser registradas informações durante a execução de um serviço.

Atualmente, a aplicação inclui:
- Autenticação por e-mail e senha utilizando Supabase Auth.
- Persistência de sessões de autenticação por meio do React Native AsyncStorage.
- Consulta ao perfil do usuário utilizando a tabela tb_usuarios e seu relacionamento com tb_unidade.
- Estrutura de navegação que combina Stack Navigator, Drawer Navigator e Bottom Tabs.
- Telas de ordens de serviço com acesso às seções de inspeção, ensaios elétricos e mecânicos, orçamento, relatórios de montagem e pintura.
- Tela de câmera desenvolvida com Expo Camera.
O repositório atual representa uma implementação inicial desses fluxos, e não um sistema completo de gestão de ordens de serviço.
Módulos da aplicação
Módulo	Implementação atual
Autenticação	Telas de login e cadastro utilizando Supabase Auth
Perfil do usuário	Carrega o perfil do usuário autenticado e sua unidade relacionada
Tela principal	Exibe cartões de ordens de serviço; atualmente utiliza componentes com dados estáticos
Detalhes da OS	Disponibiliza navegação para as seções da ordem de serviço
Inspeção visual	Inclui um fluxo de câmera para captura de imagens
Ensaios elétricos	Contém interfaces de formulário para medições com megôhmetro e miliohmímetro
Ensaios mecânicos	Inclui componentes de formulário para medições
Orçamento	Contém uma interface inicial para itens e serviços
Relatórios	Inclui interfaces para relatórios de montagem e pintura
Histórico	Exibe uma tela de histórico com registros de exemplo
Tecnologias utilizadas
Aplicação mobile
- React Native 0.81.5 — desenvolvimento da interface mobile multiplataforma.
- Expo SDK 54 — ferramentas de desenvolvimento e configuração da aplicação.
- React 19.1 — biblioteca para construção da interface baseada em componentes.
- TypeScript 5.9 — tipagem estática para o código da aplicação.
- React Navigation 7 — navegação Stack, Drawer e Bottom Tabs.
- Expo Camera 17 — acesso à câmera e captura de imagens.
- React Native AsyncStorage 2 — armazenamento persistente utilizado pelo cliente de autenticação do Supabase.
Serviços de backend
- Supabase JavaScript Client 2 — autenticação e acesso ao banco de dados.
- Supabase Auth — autenticação por e-mail e senha, cadastro e encerramento de sessão.
Bibliotecas auxiliares
- @react-native-picker/picker — controles de seleção utilizados nos formulários.
- react-native-dotenv — carregamento de variáveis de ambiente por meio do módulo @env.
- babel-plugin-module-resolver — configuração de aliases para os caminhos dos módulos.
Arquitetura
A aplicação utiliza uma organização em camadas relativamente simples:
```mermaid
flowchart TD
    A["App.tsx"] --> B["React Navigation"]
    A --> C["AuthProvider"]
    B --> D["Telas de autenticação"]
    B --> E["Drawer Navigator"]
    E --> F["Bottom Tabs"]
    F --> G["Principal / Ordens de serviço"]
    F --> H["Histórico"]
    F --> I["Perfil"]
    B --> J["Detalhes da OS"]
    J --> K["Inspeção e formulários de ensaios"]
    K --> L["Tela de câmera"]
    C --> M["AuthContext"]
    M --> N["Cliente Supabase"]
    D --> O["Serviços de autenticação"]
    O --> N
    I --> N
    P["Serviço CRUD"] --> N
    N --> Q["Supabase Auth e banco de dados"]
```
Responsabilidades dos principais componentes
- App.tsx inicializa o container de navegação, observa a sessão de autenticação do Supabase e seleciona a estrutura de navegação autenticada ou não autenticada.
- src/contexts/AuthContext.tsx disponibiliza a sessão, o perfil do usuário, o estado de carregamento e a operação de encerramento de sessão por meio do React Context.
- src/services/supabaseClient.ts cria o cliente Supabase e configura a persistência da sessão utilizando AsyncStorage.
- src/services/auth/ contém as operações de login, cadastro e logout.
- src/services/Crud/crud.ts disponibiliza operações genéricas de criação, leitura, atualização, exclusão e consulta filtrada para uma tabela Supabase informada.
- src/screens/ contém as telas da aplicação e as visualizações relacionadas à navegação.
- src/components/ reúne elementos de interface reutilizáveis e componentes de formulários.
O serviço CRUD está disponível, mas os formulários de ordens de serviço presentes no repositório ainda não estão conectados a ele para persistir seus dados.
Estrutura do projeto

louro-mobile/

├── assets/                         # Imagens e ícones da aplicação

├── src/

│   ├── components/

│   │    ├── AddButton/

│   │    ├── Cabecalho/

│   │    ├── CameraComponent/

│   │    ├── Card/

│   │    ├── HistoryLogs/

│   │    ├── Input/

│   │    ├── RegisterButton/

│   │    │    ├── components/         # Formulários elétricos, mecânicos, orçamento e pintura

│   │    │    └── utils/

│   │    ├── Seletor/

│   │    └── SendButton/

│   ├── contexts/

│   │      └── AuthContext.tsx

│   ├── screens/

│   │      ├── (tabs)/                 # Perfil e histórico

│   │      ├── CameraScreen/

│   │      ├── navigation/             # Navegadores Drawer e Bottom Tabs

│   │      ├── OsData/                 # Dados da OS e seções de formulários

│   │      ├── OsInfo/                 # Seleção das seções da ordem de serviço

│   │      ├── Cadastro.tsx

│   │      ├── Login.tsx

│   │      └── Main.tsx

│   ├── services/

│   │      ├── auth/                   # Login, cadastro e logout

│   │      ├── Crud/

│   │      └── supabaseClient.ts

│   └── utils/

├── App.tsx

├── app.json

├── babel.config.js

├── index.ts

├── package.json

├── tsconfig.json

└── .gitignore

Como começar
Pré-requisitos
- Node.js (recomenda-se uma versão LTS).
- npm.
- Um projeto no Supabase.
- Expo Go em um dispositivo compatível ou um ambiente de desenvolvimento Android para executar uma build nativa.
1. Clone o repositório
git clone https://github.com/SolonM12/louro-mobile.git
cd louro-mobile
2. Instale as dependências
npm install
3. Configure as variáveis de ambiente
Crie um arquivo .env na raiz do projeto. Consulte a seção Variáveis de ambiente.
4. Inicie o servidor de desenvolvimento
npm start
Siga as instruções do Expo CLI para abrir a aplicação em um dispositivo conectado ou em um emulador.

Para executar comandos específicos de cada plataforma, consulte a seção Scripts disponíveis.
Variáveis de ambiente
O cliente Supabase importa os seguintes valores por meio do módulo @env:
Variável	Finalidade
SUPABASE_URL	URL do projeto Supabase
SUPABASE_ANON_KEY	Chave anon/publishable utilizada pelo cliente Supabase
Exemplo de arquivo .env:
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua-chave-publishable-do-supabase
O projeto utiliza atualmente react-native-dotenv, configurado em babel.config.js, para carregar essas variáveis.

Nunca coloque uma chave service_role do Supabase, senha de banco de dados ou outro segredo privilegiado em uma aplicação mobile. Valores incorporados ao aplicativo cliente podem ser extraídos de uma aplicação distribuída. Proteja os dados utilizando políticas adequadas de Row Level Security (RLS).
Configuração do Supabase
O código atual de carregamento do perfil consulta:
- A tabela tb_usuarios, filtrando pelo user_id do usuário autenticado.
- O registro relacionado de tb_unidade, selecionando o campo nome.
A consulta esperada para o perfil equivale a:
supabase
  .from('tb_usuarios')
  .select('*, tb_unidade(nome)')
  .eq('user_id', userId)
  .single();
O repositório não inclui um schema completo do banco de dados nem um conjunto de migrations. Configure as tabelas, os relacionamentos, as opções de autenticação e as políticas de acesso no seu próprio projeto Supabase antes de esperar que os dados do perfil sejam carregados.

Habilite e teste as políticas de Row Level Security para todas as tabelas acessíveis pelo cliente. As políticas devem restringir os registros de acordo com os usuários autenticados e seus respectivos níveis de acesso.
Scripts disponíveis
Os seguintes scripts estão definidos em package.json:
Comando	Descrição
npm start	Inicia o servidor de desenvolvimento do Expo
npm run android	Executa o projeto Android nativo por meio do Expo
npm run ios	Executa o projeto iOS por meio do Expo
npm run web	Inicia a versão web da aplicação
O comando para iOS requer macOS e as ferramentas de desenvolvimento iOS correspondentes para builds nativas.
Status de implementação
Esta seção diferencia a infraestrutura existente no código-fonte dos fluxos de trabalho que ainda são protótipos.
Implementado no código atual
- Operações de login e cadastro por e-mail e senha com Supabase Auth.
- Encerramento de sessão por meio do Supabase Auth.
- Configuração da persistência de sessão utilizando AsyncStorage.
- Observação das alterações no estado de autenticação.
- Recuperação do perfil do usuário em tb_usuarios, incluindo o nome da unidade relacionada.
- Estrutura de navegação Stack, Drawer e Bottom Tabs.
- Métodos reutilizáveis de CRUD para Supabase.
- Tratamento de permissões da câmera e interface de captura local de imagens.
- Componentes iniciais de interface para diferentes tipos de formulários de manutenção.
Em desenvolvimento ou ainda sem integração completa
- Os cartões de ordens de serviço utilizam atualmente cartões de exemplo repetidos, em vez de registros consultados no Supabase.
- A tela de histórico utiliza registros de atividade de demonstração.
- As telas de detalhes da ordem de serviço utilizam um número de OS fixo e informações ilustrativas.
- Vários componentes de formulário ainda são protótipos de interface; seus valores não são enviados ao banco de dados.
- O fluxo da câmera mantém o URI da imagem capturada no estado do componente. O envio da imagem e sua associação persistente a uma ordem de serviço ainda não foram implementados.
- O modelo completo de dados das ordens de serviço, as migrations e o fluxo de persistência de ponta a ponta não estão incluídos neste repositório.
Segurança
- Mantenha o arquivo .env fora do controle de versão.
- Adicione um .env.example contendo apenas os nomes das variáveis, nunca valores reais.
- Não utilize chaves privilegiadas do Supabase na aplicação cliente.
- Configure e verifique as políticas de Row Level Security antes de utilizar dados operacionais reais.
- Não faça commit de informações de clientes, registros de produção, tokens de acesso, credenciais de assinatura ou exportações privadas do banco de dados.
- Se uma credencial já foi commitada ou publicada, revogue-a ou gere uma nova. Remover o valor da versão mais recente não o elimina do histórico do Git.
Roadmap
Próximas etapas possíveis, considerando a implementação atual:
- [ ] Definir e documentar o modelo de dados das ordens de serviço.
- [ ] Substituir os cartões de exemplo por registros consultados no Supabase.
- [ ] Conectar os formulários de inspeção e ensaios ao estado validado da aplicação.
- [ ] Persistir os envios dos formulários e associá-los às respectivas ordens de serviço.
- [ ] Enviar as imagens capturadas para o Supabase Storage e vinculá-las ao registro correspondente.
- [ ] Implementar o histórico real de atividades.
- [ ] Adicionar validação aos formulários e estados consistentes de erro e carregamento.
- [ ] Adicionar testes automatizados para autenticação, serviços de dados e fluxos principais.
- [ ] Documentar migrations do banco de dados e políticas RLS.
- [ ] Adicionar capturas de tela e uma demonstração breve da aplicação.
Louro Mobile — um projeto em desenvolvimento que explora fluxos mobile para operações de manutenção eletromecânica.
