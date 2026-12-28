/**
 * Tipos (JSDoc) do conteúdo. Servem como documentação e autocomplete no editor.
 *
 * @typedef {Object} LocaleDef
 * @property {string} code   Código BCP-47 (ex.: "pt-BR")
 * @property {string} label  Rótulo curto no seletor (ex.: "PT")
 * @property {string} name   Nome completo do idioma
 * @property {string} path   Caminho da URL do idioma (ex.: "/en/")
 *
 * @typedef {Object} SectionDef
 * @property {string} id       Âncora/ID único da seção (usado em #links)
 * @property {string} type     Chave do registry (hero, services, projects, process, plans, contact, footer)
 * @property {boolean} enabled Se false, não é renderizada
 *
 * @typedef {Object} PlanDef  Textos em locales/*.json → plans.categories.<cat>.plans.<id> (name, audience)
 * @property {string} id
 * @property {boolean} highlight  true = placa em destaque ("Recomendado")
 * @property {boolean} inherits   true = mostra "Tudo do <plano anterior>, mais:" antes dos itens
 * @property {string[]} features  Ids dos itens, na ordem (chaves de PlansConfig.features)
 *
 * @typedef {Object} FeatureDef  Texto em locales/*.json → plans.features.<id> (title, detail opcional)
 * @property {'site'|'web'|'shop'|'care'} theme  Assunto = cor da pecinha (--tile-<theme> em tokens.css)
 * @property {string} [icon]   Arquivo em illustrations/icons/ (padrão: o id do item)
 * @property {string} [group]  Itens do mesmo grupo se substituem: o do plano maior tira o do menor da linha de itens herdados
 *
 * @typedef {Object} PlanCategory
 * @property {string} id  "sites" | "systems". Rótulo em plans.categories.<id>.label
 * @property {string} priceKey  Chave da tabela de preços em cada região ("sites" | "sistemas")
 * @property {boolean} [hidden]  Tira a categoria da página sem apagar planos e preços
 * @property {boolean} [notice]  Com hidden: convite no lugar dos planos (plans.categories.<id>.notice.{title,text,cta,message})
 * @property {PlanDef[]} plans   Até 4 (um prédio para cada)
 *
 * @typedef {Object} PlansConfig
 * @property {PlanCategory[]} categories
 * @property {Object<string, FeatureDef>} features  Itens dos planos, pelo id
 * @property {string[]} trust  Ids das garantias (plans.trust.<id>)
 * @property {boolean} disclaimer  Exibe plans.disclaimer ao lado do FAQ
 * @property {string[]} faq  Ids das perguntas (plans.faq.<id>.{q,a})
 *
 * @typedef {Object} Region  Tabela de preços mensais de uma região (site.json → pricing.regions)
 * @property {string} id  BR | US | EU | MX | CL | CO | AR | LATAM (rótulo em plans.region.names.<id>)
 * @property {string} currency  ISO 4217 (BRL, USD, EUR, MXN, CLP, COP...)
 * @property {string} locale  Locale do Intl.NumberFormat (ex.: "es-MX"); sem casas decimais
 * @property {string[]} countries  Códigos de país/região BCP-47 que caem nesta região (ex.: "MX", "419")
 * @property {string[]} languages  Idiomas sem região que caem aqui (ex.: "pt" → BR)
 * @property {string} [flag]  Bandeira (components/Flag.jsx)
 * @property {Object<string, number>} sites  essencial, profissional, premium, premiumPainel
 * @property {Object<string, number>} sistemas  essencial, profissional, premium
 * @property {{amount: number, currency?: string}} [domainFee]  Taxa de transferência/registro do domínio (cancelamento < 12 meses) → {fee} em plans.domainClause
 * @property {Object} [alternatives]  Tabela alternativa desativada (ex.: AR em ARS)
 *
 * @typedef {Object} SiteConfig
 * @property {string} defaultLocale
 * @property {string} siteUrl
 * @property {LocaleDef[]} locales
 * @property {{name: string}} brand
 * @property {SectionDef[]} sections
 * @property {string[]} services  Ids dos serviços (locales → services.items.<id>.{name,points}); o id é também o nome da ilustração
 * @property {{steps: string[]}} process  Até 4 etapas (locales → process.steps.<id>.{title,happens,receive})
 * @property {{whatsapp: string, whatsappDisplay?: string, email?: string, linkedin?: string, github?: string}} contact
 *   whatsapp só dígitos com DDI. Textos pré-preenchidos em locales → contact.whatsappText / emailSubject
 * @property {PlansConfig} plansConfig
 * @property {{defaultRegion: string, regions: Region[]}} pricing  Preços por região (independe do idioma)
 *
 * @typedef {Object} ProjectDef
 * @property {string} id         Igual ao nome da pasta em public/projects/<id>/
 * @property {string[]} tags
 * @property {'production'|'in-progress'|'archived'|'internal'|'completed'} status  internal = "Em produção · Uso corporativo"
 * @property {boolean} [confidential]  true = acrescenta "Confidencial" (use sem links)
 * @property {string} cover      Nome do arquivo da capa dentro da pasta
 * @property {{demo?: string, repo?: string}} links
 */
export {};
