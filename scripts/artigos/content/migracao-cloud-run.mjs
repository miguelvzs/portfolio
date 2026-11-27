// Fonte única dos fatos: perfil público do LinkedIn (Documents/dev/personal/linkedin-2026-11.md).
// O resto do texto explica o que cada peça garante; nada de volume, tabela, ferramenta ou roteiro interno.
export default {
  pt: {
    title: "Como migrei o Hub de RH para o Google Cloud",
    description:
      "Terraform, Cloud SQL com IP privado, deploy sem chave estática e uma virada de banco ensaiada em QA, conferida por contagem e checksum, com cutover de cerca de 45 minutos e rollback pronto.",
    ogDescription:
      "Infraestrutura em Terraform, deploy sem chave estática e uma virada de banco ensaiada em QA, conferida por contagem e checksum.",
    date: "novembro de 2026",
    isoDate: "2026-11-27",
    lead:
      "Na Enviagora, conduzi a migração do Hub de RH para o Google Cloud. É um sistema em produção, com dados de pessoas. Este texto conta as decisões e o protocolo da virada. Volume de dados, nomes de tabelas e o roteiro exato ficam de fora, porque são internos.",
    body: `
<h2>O problema</h2>
<p>Numa migração de banco em produção, dois erros custam caro. O primeiro é um dado que chega diferente e ninguém percebe: um registro a menos, uma data com fuso trocado, um texto cortado. O segundo é uma janela de parada que se estica porque, no meio da virada, ninguém sabe ao certo se dá para voltar.</p>
<p>Os dois aparecem quando decisões que deveriam ter sido testadas antes ficam para o dia da virada. O trabalho foi tirar essas decisões do dia e colocá-las em código, em ensaio e em critérios de conferência.</p>

<h2>A restrição</h2>
<p>Dado de RH é dado pessoal, e a LGPD vale para ele. Isso tira da mesa algumas saídas que resolvem o problema de hoje e deixam uma porta aberta: banco com IP público liberado por lista de endereços, chave de conta de serviço guardada como segredo no CI, deploy direto da branch para produção. A infraestrutura nova precisava fechar essas portas desde o começo, e não numa segunda etapa.</p>

<h2>A decisão: o destino inteiro em Terraform</h2>
<p>Uso o Google Cloud com Terraform em todos os projetos, e o Hub de RH entrou do mesmo jeito. O destino ficou declarado em código:</p>
<dl class="pairs">
  <div><dt>Cloud Run</dt><dd>Os serviços rodam em contêiner, sem servidor para administrar. Uma versão nova é uma imagem nova, e voltar é apontar para a anterior.</dd></div>
  <div><dt>Cloud SQL com IP privado</dt><dd>O banco PostgreSQL não tem endereço na internet. Só chega nele o que está dentro da rede privada, então uma senha vazada sozinha não basta para conectar.</dd></div>
  <div><dt>Secret Manager</dt><dd>Senhas e chaves ficam fora do código e fora de variáveis soltas do pipeline. O serviço lê o segredo quando precisa, e o acesso a ele tem permissão própria.</dd></div>
  <div><dt>Load Balancer e Cloud DNS</dt><dd>A entrada pública fica num ponto só, e o DNS também é código. Quem muda o endereço do sistema muda um arquivo revisado, não um painel.</dd></div>
</dl>
<p>Com tudo em Terraform, a infraestrutura entra no mesmo fluxo de revisão do código da aplicação. Isso ajuda na virada: com a infraestrutura escrita, comparar a configuração declarada de QA e de produção vira leitura de código. Essa comparação mostra o que foi declarado diferente. Ela não substitui conferir o ambiente que está de fato rodando.</p>

<h2>Deploy sem chave estática e com aprovação</h2>
<p>O CI/CD roda no GitHub Actions e se autentica no Google Cloud por Workload Identity Federation. A cada execução, o GitHub emite um token de curta duração, e o Google troca esse token por uma credencial temporária com as permissões daquele pipeline. Não existe arquivo JSON de conta de serviço guardado como segredo. Sem chave fixa, não há chave para vazar, para girar de tempos em tempos ou para esquecer num fork.</p>
<p>O pipeline também roda secret scanning, e o deploy em produção só sai com aprovação. Esse portão separa duas coisas que costumam se confundir: um código aprovado em revisão e a autorização para mudar a produção. O merge prova a primeira. A segunda é uma decisão à parte, tomada por uma pessoa.</p>

<h2>O protocolo da virada</h2>
<p class="flow-label">a virada, em ordem</p>
<ol class="flow" aria-label="Protocolo da virada">
  <li><span>Ensaio completo em QA</span></li>
  <li><span>Contagem e checksum</span></li>
  <li><span>Cutover de ~45 min</span></li>
  <li><span>Rollback pronto</span></li>
</ol>
<h3>1. Ensaio completo em QA</h3>
<p>A migração inteira roda antes num ambiente de QA, do começo ao fim, com os mesmos passos que vão rodar em produção. O ensaio permite encontrar erros antes de eles afetarem a produção. É também onde dá para saber, antes, quanto tempo a virada pede. Sem ensaio, a duração da janela de manutenção vira um palpite.</p>
<h3>2. Validação por contagem e checksum</h3>
<p>A contagem de registros pega o que falta ou o que sobrou. O checksum pega o que chegou alterado mesmo com a contagem certa, como um campo com outra codificação de caracteres ou um valor arredondado. Juntas, as duas ajudam a responder à pergunta que decide o fim da virada: o que está no destino é o que estava na origem?</p>
<p>O critério precisa estar escrito antes de a virada começar. Decidir na hora se uma diferença é aceitável, com o sistema parado e gente esperando, é exatamente a decisão que o ensaio existe para evitar.</p>
<h3>3. Cutover de cerca de 45 minutos</h3>
<p>A virada em produção levou cerca de 45 minutos, seguindo os passos que já tinham rodado no ensaio.</p>
<h3>4. Rollback pronto</h3>
<p>O caminho de volta estava preparado antes de a virada começar. Um rollback que só é pensado quando algo dá errado, na prática, não existe: alguém vai improvisar com o sistema parado.</p>

<h2>O que esse protocolo não prova</h2>
<p>Contagem e checksum ajudam a verificar a integridade dos dados comparados, e a força dessa verificação depende do que entra na comparação. Elas não provam que a aplicação se comporta igual no ambiente novo. Isso depende dos testes da própria aplicação, e o ensaio em QA só cobre o que o QA reproduz. Se o QA não tem o volume nem as esquisitices do dado real, o ensaio também não tem.</p>
<p>Os 45 minutos valem para esta virada, com este banco. Não são uma regra para a próxima migração. O que dá para reaproveitar é o protocolo: ensaiar inteiro, escrever o critério de conferência antes e ter a volta pronta.</p>

<h2>Depois da migração</h2>
<p>Hoje faço parte do time que constrói o EnviaMind, a plataforma única da Enviagora, que reúne RH, operação, portaria, financeiro e diretoria. A base é a mesma do Hub: Terraform, Cloud Run, Cloud SQL com IP privado e CI/CD com Workload Identity Federation, num monorepo com cerca de 20 sistemas importados com histórico. Os dados ficam em PostgreSQL por camadas (raw, trusted e refined), com chave universal de pessoa, RLS e RBAC calculado no servidor.</p>
`,
    sources:
      "Tudo o que está neste texto também está no meu perfil público do LinkedIn (novembro de 2026). Não há dado de cliente, de pessoa nem detalhe interno da Enviagora. As explicações sobre o que cada peça garante são minhas.",
  },

  en: {
    title: "How I migrated the HR Hub to Google Cloud",
    description:
      "Terraform, private-IP Cloud SQL, deploys with no static key and a database cutover rehearsed in QA, checked by row counts and checksums, taking about 45 minutes with rollback ready.",
    ogDescription:
      "Infrastructure in Terraform, deploys with no static key and a database cutover rehearsed in QA, checked by row counts and checksums.",
    date: "November 2026",
    isoDate: "2026-11-27",
    lead:
      "At Enviagora, I led the migration of the HR Hub to Google Cloud. It's a production system that holds people's data. This piece covers the decisions and the cutover protocol. Data volume, table names and the exact runbook are left out because they're internal.",
    body: `
<h2>The problem</h2>
<p>In a production database migration, two mistakes are expensive. One is data that arrives different and nobody notices: a missing record, a date in the wrong time zone, a truncated string. The other is a downtime window that keeps stretching because, halfway through, nobody is sure you can still go back.</p>
<p>Both show up when decisions that should have been tested earlier get pushed to cutover day. The work was moving those decisions out of that day and into code, a rehearsal and written checks.</p>

<h2>The constraint</h2>
<p>HR data is personal data, and Brazil's data protection law (LGPD) applies to it. That rules out a few shortcuts that solve today's problem and leave a door open: a database with a public IP and an allowlist, a service account key stored as a CI secret, deploying straight from a branch to production. The new infrastructure had to close those doors from the start, not in a second phase.</p>

<h2>The decision: the whole target in Terraform</h2>
<p>I run every project on Google Cloud with Terraform, and the HR Hub went the same way. The target was declared in code:</p>
<dl class="pairs">
  <div><dt>Cloud Run</dt><dd>Services run as containers, with no servers to manage. A new version is a new image, and going back means pointing at the previous one.</dd></div>
  <div><dt>Cloud SQL with a private IP</dt><dd>The PostgreSQL database has no address on the internet. Only things inside the private network can reach it, so a leaked password alone isn't enough to connect.</dd></div>
  <div><dt>Secret Manager</dt><dd>Passwords and keys stay out of the code and out of loose pipeline variables. The service reads a secret when it needs it, and access to that secret has its own permission.</dd></div>
  <div><dt>Load Balancer and Cloud DNS</dt><dd>Public traffic enters through a single point, and DNS is code too. Changing the system's address means changing a reviewed file, not clicking through a console.</dd></div>
</dl>
<p>With everything in Terraform, infrastructure goes through the same review flow as application code. That helps with the cutover: with the infrastructure written down, comparing the declared configuration of QA and production becomes a matter of reading code. That comparison shows what was declared differently. It doesn't replace checking the environment that is actually running.</p>

<h2>Deploys with no static key, and with approval</h2>
<p>CI/CD runs on GitHub Actions and authenticates to Google Cloud through Workload Identity Federation. On each run, GitHub issues a short-lived token, and Google exchanges it for a temporary credential with that pipeline's permissions. There's no service account JSON file stored as a secret. With no long-lived key, there's no key to leak, to rotate every few months or to forget in a fork.</p>
<p>The pipeline also runs secret scanning, and production deploys only go out with approval. That gate separates two things that often get mixed up: code that passed review, and permission to change production. The merge proves the first. The second is a separate decision, made by a person.</p>

<h2>The cutover protocol</h2>
<p class="flow-label">the cutover, in order</p>
<ol class="flow" aria-label="Cutover protocol">
  <li><span>Full rehearsal in QA</span></li>
  <li><span>Row counts and checksums</span></li>
  <li><span>~45 min cutover</span></li>
  <li><span>Rollback ready</span></li>
</ol>
<h3>1. Full rehearsal in QA</h3>
<p>The whole migration runs first in a QA environment, start to finish, with the same steps that will run in production. The rehearsal makes it possible to find mistakes before they affect production. It's also where you find out, ahead of time, how long the cutover takes. Without it, the length of the maintenance window is a guess.</p>
<h3>2. Validation by row counts and checksums</h3>
<p>Row counts catch what's missing or extra. Checksums catch what arrived changed even when the count is right, like a field in a different character encoding or a rounded value. Together they help answer the question that decides when the cutover is done: is what's in the target what was in the source?</p>
<p>The acceptance criteria have to be written down before the cutover starts. Deciding on the spot whether a difference is acceptable, with the system down and people waiting, is exactly the decision the rehearsal exists to avoid.</p>
<h3>3. A cutover of about 45 minutes</h3>
<p>The production cutover took about 45 minutes, following the steps that had already run in the rehearsal.</p>
<h3>4. Rollback ready</h3>
<p>The way back was prepared before the cutover began. A rollback that only gets thought about once something breaks doesn't really exist: someone ends up improvising while the system is down.</p>

<h2>What this protocol doesn't prove</h2>
<p>Row counts and checksums help verify the integrity of the data being compared, and how strong that check is depends on what goes into the comparison. They don't prove the application behaves the same in the new environment. That depends on the application's own tests, and the QA rehearsal only covers what QA reproduces. If QA doesn't have the volume or the quirks of real data, neither does the rehearsal.</p>
<p>The 45 minutes apply to this cutover, with this database. They're not a rule for the next migration. What carries over is the protocol: rehearse the whole thing, write the checks before you start and have the way back ready.</p>

<h2>After the migration</h2>
<p>I'm now part of the team building EnviaMind, Enviagora's single platform for HR, operations, the gatehouse, finance and leadership. It sits on the same foundation as the Hub: Terraform, Cloud Run, private-IP Cloud SQL and CI/CD with Workload Identity Federation, in a monorepo with about 20 systems imported with their history. Data lives in PostgreSQL in layers (raw, trusted and refined), with a universal person key, RLS and server-side RBAC.</p>
`,
    sources:
      "Everything in this piece is also on my public LinkedIn profile (November 2026). There's no client data, no personal data and no internal Enviagora detail. The explanations of what each piece guarantees are my own.",
  },

  es: {
    title: "Cómo migré el Hub de RR. HH. a Google Cloud",
    description:
      "Terraform, Cloud SQL con IP privada, despliegues sin clave fija y un corte de base de datos ensayado en QA, verificado por conteo y checksum, de unos 45 minutos y con reversión lista.",
    ogDescription:
      "Infraestructura en Terraform, despliegues sin clave fija y un corte de base de datos ensayado en QA, verificado por conteo y checksum.",
    date: "noviembre de 2026",
    isoDate: "2026-11-27",
    lead:
      "En Enviagora, dirigí la migración del Hub de RR. HH. a Google Cloud. Es un sistema en producción con datos de personas. Este texto cuenta las decisiones y el protocolo del corte. El volumen de datos, los nombres de las tablas y el procedimiento exacto quedan fuera, porque son internos.",
    body: `
<h2>El problema</h2>
<p>En una migración de base de datos en producción, dos errores salen caros. El primero es un dato que llega distinto sin que nadie lo note: un registro de menos, una fecha con otra zona horaria, un texto recortado. El segundo es una ventana de interrupción que se alarga porque, a mitad del corte, nadie sabe con certeza si todavía se puede volver atrás.</p>
<p>Los dos aparecen cuando decisiones que debían probarse antes quedan para el día del corte. El trabajo consistió en sacar esas decisiones de ese día y llevarlas al código, a un ensayo y a criterios de verificación escritos.</p>

<h2>La restricción</h2>
<p>Los datos de RR. HH. son datos personales, y la ley brasileña de protección de datos (LGPD) se aplica a ellos. Eso descarta algunos atajos que resuelven el problema de hoy y dejan una puerta abierta: una base de datos con IP pública y una lista de direcciones permitidas, una clave de cuenta de servicio guardada como secreto en el CI, un despliegue directo de una rama a producción. La infraestructura nueva tenía que cerrar esas puertas desde el principio, no en una segunda etapa.</p>

<h2>La decisión: todo el destino en Terraform</h2>
<p>Uso Google Cloud con Terraform en todos los proyectos, y el Hub de RR. HH. entró de la misma forma. El destino quedó declarado en código:</p>
<dl class="pairs">
  <div><dt>Cloud Run</dt><dd>Los servicios corren en contenedores, sin servidores que administrar. Una versión nueva es una imagen nueva, y volver atrás es apuntar a la anterior.</dd></div>
  <div><dt>Cloud SQL con IP privada</dt><dd>La base de datos PostgreSQL no tiene dirección en internet. Solo llega a ella lo que está dentro de la red privada, así que una contraseña filtrada no alcanza por sí sola para conectarse.</dd></div>
  <div><dt>Secret Manager</dt><dd>Las contraseñas y claves quedan fuera del código y fuera de variables sueltas del pipeline. El servicio lee el secreto cuando lo necesita, y el acceso a ese secreto tiene su propio permiso.</dd></div>
  <div><dt>Load Balancer y Cloud DNS</dt><dd>La entrada pública está en un solo punto, y el DNS también es código. Cambiar la dirección del sistema es cambiar un archivo revisado, no hacer clic en un panel.</dd></div>
</dl>
<p>Con todo en Terraform, la infraestructura pasa por el mismo flujo de revisión que el código de la aplicación. Eso ayuda en el corte: con la infraestructura escrita, comparar la configuración declarada de QA y de producción se vuelve una lectura de código. Esa comparación muestra lo que se declaró distinto. No reemplaza verificar el entorno que está funcionando de verdad.</p>

<h2>Despliegue sin clave fija y con aprobación</h2>
<p>El CI/CD corre en GitHub Actions y se autentica en Google Cloud con Workload Identity Federation. En cada ejecución, GitHub emite un token de corta duración, y Google lo cambia por una credencial temporal con los permisos de ese pipeline. No hay ningún archivo JSON de cuenta de servicio guardado como secreto. Sin clave fija, no hay clave que se filtre, que haya que rotar de vez en cuando o que quede olvidada en un fork.</p>
<p>El pipeline también ejecuta detección de secretos, y el despliegue a producción solo sale con aprobación. Ese punto de aprobación separa dos cosas que suelen confundirse: un código aprobado en revisión y la autorización para cambiar producción. La fusión de la rama prueba lo primero. Lo segundo es una decisión aparte, que toma una persona.</p>

<h2>El protocolo del corte</h2>
<p class="flow-label">el corte, en orden</p>
<ol class="flow" aria-label="Protocolo del corte">
  <li><span>Ensayo completo en QA</span></li>
  <li><span>Conteo y checksum</span></li>
  <li><span>Corte de ~45 min</span></li>
  <li><span>Reversión lista</span></li>
</ol>
<h3>1. Ensayo completo en QA</h3>
<p>La migración entera corre antes en un entorno de QA, de principio a fin, con los mismos pasos que van a correr en producción. El ensayo permite encontrar errores antes de que afecten a producción. También es donde se sabe, de antemano, cuánto tiempo pide el corte. Sin ensayo, la duración de la ventana de mantenimiento es una suposición.</p>
<h3>2. Validación por conteo y checksum</h3>
<p>El conteo de registros detecta lo que falta o lo que sobra. El checksum detecta lo que llegó alterado aunque el conteo coincida, como un campo con otra codificación de caracteres o un valor redondeado. Juntos ayudan a responder la pregunta que define el final del corte: ¿lo que está en el destino es lo que estaba en el origen?</p>
<p>El criterio tiene que estar escrito antes de empezar. Decidir en el momento si una diferencia es aceptable, con el sistema detenido y gente esperando, es justamente la decisión que el ensayo existe para evitar.</p>
<h3>3. Un corte de unos 45 minutos</h3>
<p>El corte en producción duró unos 45 minutos, siguiendo los pasos que ya se habían ejecutado en el ensayo.</p>
<h3>4. Reversión lista</h3>
<p>El camino de vuelta estaba preparado antes de que empezara el corte. Una reversión en la que solo se piensa cuando algo falla, en la práctica, no existe: alguien termina improvisando con el sistema detenido.</p>

<h2>Lo que este protocolo no prueba</h2>
<p>El conteo y el checksum ayudan a verificar la integridad de los datos comparados, y la solidez de esa verificación depende de lo que entra en la comparación. No prueban que la aplicación se comporte igual en el entorno nuevo. Eso depende de las pruebas de la propia aplicación, y el ensayo en QA solo cubre lo que QA reproduce. Si QA no tiene el volumen ni las rarezas de los datos reales, el ensayo tampoco.</p>
<p>Los 45 minutos valen para este corte, con esta base de datos. No son una regla para la próxima migración. Lo que sí se puede reutilizar es el protocolo: ensayar todo, escribir la verificación antes de empezar y tener lista la vuelta.</p>

<h2>Después de la migración</h2>
<p>Hoy formo parte del equipo que construye EnviaMind, la plataforma única de Enviagora, que reúne RR. HH., operación, control de acceso, finanzas y dirección. La base es la misma del Hub: Terraform, Cloud Run, Cloud SQL con IP privada y CI/CD con Workload Identity Federation, en un monorepo con unos 20 sistemas importados con su historial. Los datos están en PostgreSQL por capas (raw, trusted y refined), con una clave universal de persona, RLS y RBAC calculado en el servidor.</p>
`,
    sources:
      "Todo lo que aparece en este texto también está en mi perfil público de LinkedIn (noviembre de 2026). No hay datos de clientes, de personas ni detalles internos de Enviagora. Las explicaciones sobre lo que garantiza cada pieza son mías.",
  },
}
