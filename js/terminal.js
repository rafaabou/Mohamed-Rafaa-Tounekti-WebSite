(function () {
  'use strict';

  var out = document.getElementById('terminal-output');
  var form = document.getElementById('terminal-form');
  var input = document.getElementById('terminal-input');

  var PROMPT = 'visitor@rafaa:~$';
  var history = [];
  var historyIndex = null;

  /* language prefix of the current URL (/ar/cli/ -> /ar), empty at the root */
  function langPrefix() {
    var seg = location.pathname.split('/').filter(Boolean)[0];
    return ['pt', 'en', 'fr', 'ar'].indexOf(seg) !== -1 ? '/' + seg : '';
  }
  function langCode() {
    var p = langPrefix();
    return p ? p.slice(1) : 'en';
  }

  var STRINGS = {
    en: {
      welcome: ['Welcome to the Mohamed Rafaa Tounekti interactive terminal', 'Type `help` to list available commands.'],
      helpTitle: 'Available commands:',
      helpLines: ['Show this help', 'Show the operator profile', 'List technical skills', 'List work experience', 'Run the security posture audit', 'Show contact details', 'Show CV resources', 'Show site architecture', 'Show the source repository', 'Clear the terminal'],
      helpFooter: 'Type a command and press Enter. Use ArrowUp / ArrowDown for history.',
      whoami: ['Operator: Mohamed Rafaa Tounekti', 'Role: Cloud Native Platform Engineer with affinity to security', 'Location: Bela Vista, Sao Paulo, Brazil (UTC-3)', 'Work authorization: Brazil — fully authorized; CPF & CTPS ready for CLT', 'Languages: Arabic native, French professional, English professional, Portuguese basic / learning (A2)'],
      skillsTitle: 'Technical skills (from the CV):',
      skillsLabels: ['Cloud', 'Containers & orchestration', 'CI/CD & GitOps', 'Infrastructure as Code', 'Security', 'Monitoring & logging'],
      expTitle: 'Work experience (from the CV):',
      expLines: ['DevOps & DevSecOps Engineer — TUNISIE SOFTWARE FACTORY & BE-SOFTILYS (Oct 2024 – Jun 2025)', 'DevOps Engineer — DOPIFY SOFTWARE & TECHNOLOGIES (Jan 2024 – Apr 2024)', 'DevOps Engineer — GEO-TRACKING GROUP (Apr 2022 – Oct 2023)', 'System Administrator — VARIOUS ORGANIZATIONS (Feb 2016 – Jan 2022)'],
      auditTitle: 'Security audit — static Cloudflare portfolio, no backend',
      auditSri: 'SRI: Font Awesome CSS pinned with integrity + crossorigin',
      auditHeaders: 'Security headers: CSP meta plus platform headers file',
      auditPrivacy: 'Privacy notice:',
      auditDelivery: 'Delivery: static-only site behind Cloudflare, no backend services',
      contactTitle: 'Contact:',
      emailLabel: 'Email',
      cvTitle: 'CV resources — English:',
      archTitle: 'Site architecture:',
      homeLabel: 'Home',
      archLabel: 'Architecture',
      repoTitle: 'Source repository:',
      unknown: 'Unknown command:'
    },
    pt: {
      welcome: ['Bem-vindo ao terminal interativo de Mohamed Rafaa Tounekti', 'Digite `help` para listar os comandos disponíveis.'],
      helpTitle: 'Comandos disponíveis:',
      helpLines: ['Mostrar esta ajuda', 'Mostrar o perfil do operador', 'Listar competências técnicas', 'Listar experiência profissional', 'Executar auditoria de postura de segurança', 'Mostrar dados de contato', 'Mostrar recursos do CV', 'Mostrar arquitetura do site', 'Mostrar o repositório fonte', 'Limpar o terminal'],
      helpFooter: 'Digite um comando e pressione Enter. Use ArrowUp / ArrowDown para o histórico.',
      whoami: ['Operador: Mohamed Rafaa Tounekti', 'Cargo: Engenheiro de Plataforma Cloud Native com afinidade por segurança', 'Localização: Bela Vista, São Paulo, Brasil (UTC−3)', 'Autorização de trabalho: Brasil — completa; CPF e CTPS prontos para CLT', 'Idiomas: árabe (nativo), francês (profissional), inglês (profissional), português (básico / em aprendizado, A2)'],
      skillsTitle: 'Competências técnicas (do CV):',
      skillsLabels: ['Cloud', 'Contêineres & orquestração', 'CI/CD & GitOps', 'Infraestrutura como Código', 'Segurança', 'Monitoramento & Logging'],
      expTitle: 'Experiência profissional (do CV):',
      expLines: ['Engenheiro DevOps & DevSecOps — TUNISIE SOFTWARE FACTORY & BE-SOFTILYS (Out 2024 – Jun 2025)', 'Engenheiro DevOps — DOPIFY SOFTWARE & TECHNOLOGIES (Jan 2024 – Abr 2024)', 'Engenheiro DevOps — GEO-TRACKING GROUP (Abr 2022 – Out 2023)', 'Administrador de Sistemas — DIVERSAS ORGANIZAÇÕES (Fev 2016 – Jan 2022)'],
      auditTitle: 'Auditoria de segurança — portfólio estático no Cloudflare, sem backend',
      auditSri: 'SRI: CSS do Font Awesome fixado com integrity + crossorigin',
      auditHeaders: 'Cabeçalhos de segurança: meta CSP mais arquivo de headers da plataforma',
      auditPrivacy: 'Aviso de privacidade:',
      auditDelivery: 'Entrega: site somente estático atrás do Cloudflare, sem serviços de backend',
      contactTitle: 'Contato:',
      emailLabel: 'E-mail',
      cvTitle: 'Recursos do CV — Português:',
      archTitle: 'Arquitetura do site:',
      homeLabel: 'Início',
      archLabel: 'Arquitetura',
      repoTitle: 'Repositório fonte:',
      unknown: 'Comando desconhecido:'
    },
    fr: {
      welcome: ['Bienvenue dans le terminal interactif de Mohamed Rafaa Tounekti', 'Tapez `help` pour lister les commandes disponibles.'],
      helpTitle: 'Commandes disponibles :',
      helpLines: ['Afficher cette aide', 'Afficher le profil de l’opérateur', 'Lister les compétences techniques', 'Lister l’expérience professionnelle', 'Lancer l’audit de posture de sécurité', 'Afficher les coordonnées', 'Afficher les ressources du CV', 'Afficher l’architecture du site', 'Afficher le dépôt source', 'Effacer le terminal'],
      helpFooter: 'Tapez une commande et appuyez sur Entrée. Utilisez ArrowUp / ArrowDown pour l’historique.',
      whoami: ['Opérateur : Mohamed Rafaa Tounekti', 'Rôle : Ingénieur Plateforme Cloud Native avec une affinité pour la sécurité', 'Localisation : Bela Vista, São Paulo, Brésil (UTC−3)', 'Autorisation de travail : Brésil — complète ; CPF et CTPS prêts pour CLT', 'Langues : arabe (langue maternelle), français (professionnel), anglais (professionnel), portugais (basique / en apprentissage, A2)'],
      skillsTitle: 'Compétences techniques (depuis le CV) :',
      skillsLabels: ['Cloud', 'Conteneurs & orchestration', 'CI/CD & GitOps', 'Infrastructure en tant que Code', 'Sécurité', 'Monitoring & Logging'],
      expTitle: 'Expérience professionnelle (depuis le CV) :',
      expLines: ['Ingénieur DevOps & DevSecOps — TUNISIE SOFTWARE FACTORY & BE-SOFTILYS (Octobre 2024 – Juin 2025)', 'Ingénieur DevOps — DOPIFY SOFTWARE & TECHNOLOGIES (Janvier 2024 – Avril 2024)', 'Ingénieur DevOps — GEO-TRACKING GROUP (Avril 2022 – Octobre 2023)', 'Administrateur Système — DIVERSES ORGANISATIONS (Février 2016 – Janvier 2022)'],
      auditTitle: 'Audit de sécurité — portefeuille statique Cloudflare, sans backend',
      auditSri: 'SRI : CSS Font Awesome épinglé avec integrity + crossorigin',
      auditHeaders: 'En-têtes de sécurité : meta CSP plus fichier d’en-têtes de la plateforme',
      auditPrivacy: 'Avis de confidentialité :',
      auditDelivery: 'Diffusion : site statique uniquement derrière Cloudflare, aucun service backend',
      contactTitle: 'Contact :',
      emailLabel: 'E-mail',
      cvTitle: 'Ressources CV — Français :',
      archTitle: 'Architecture du site :',
      homeLabel: 'Accueil',
      archLabel: 'Architecture',
      repoTitle: 'Dépôt source :',
      unknown: 'Commande inconnue :'
    },
    ar: {
      welcome: ['مرحبًا بك في الطرفية التفاعلية لمحمد رافع التونكتي', 'اكتب `help` لعرض الأوامر المتاحة.'],
      helpTitle: 'الأوامر المتاحة:',
      helpLines: ['عرض هذه المساعدة', 'عرض ملف المشرف', 'عرض المهارات التقنية', 'عرض الخبرة المهنية', 'تشغيل تدقيق الوضع الأمني', 'عرض بيانات الاتصال', 'عرض موارد السيرة الذاتية', 'عرض بنية الموقع', 'عرض المستودع المصدر', 'مسح الطرفية'],
      helpFooter: 'اكتب أمرًا واضغط Enter. استخدم ArrowUp / ArrowDown للسجل.',
      whoami: ['المشرف: محمد رافع التونكتي', 'الدور: مهندس منصات سحابية أصيلة مع اهتمام بالأمن', 'الموقع: بيلا فيستا، ساو باولو، البرازيل (UTC−3)', 'تصريح العمل: البرازيل — كامل؛ CPF وCTPS جاهزان لعقود CLT', 'اللغات: العربية (لغة أم)، الفرنسية (احترافية)، الإنجليزية (احترافية)، البرتغالية (أساسية / قيد التعلّم A2)'],
      skillsTitle: 'المهارات التقنية (من السيرة الذاتية):',
      skillsLabels: ['السحابة', 'الحاويات والتنسيق', 'CI/CD و GitOps', 'البنية التحتية ككود', 'الأمان', 'المراقبة والتسجيل'],
      expTitle: 'الخبرة المهنية (من السيرة الذاتية):',
      expLines: ['مهندس DevOps و DevSecOps — TUNISIE SOFTWARE FACTORY & BE-SOFTILYS (أكتوبر 2024 – يونيو 2025)', 'مهندس DevOps — DOPIFY SOFTWARE & TECHNOLOGIES (يناير 2024 – أبريل 2024)', 'مهندس DevOps — GEO-TRACKING GROUP (أبريل 2022 – أكتوبر 2023)', 'مسؤول أنظمة — مؤسسات مختلفة (فبراير 2016 – يناير 2022)'],
      auditTitle: 'تدقيق الأمان — محفظة ثابتة على Cloudflare، بدون خادم خلفي',
      auditSri: 'SRI: ملف Font Awesome CSS مثبت بـ integrity + crossorigin',
      auditHeaders: 'ترويسات الأمان: CSP meta بالإضافة إلى ملف ترويسات المنصة',
      auditPrivacy: 'إشعار الخصوصية:',
      auditDelivery: 'التوصيل: موقع ثابت فقط خلف Cloudflare، بدون خدمات خلفية',
      contactTitle: 'جهة الاتصال:',
      emailLabel: 'البريد الإلكتروني',
      cvTitle: 'موارد السيرة الذاتية — العربية:',
      archTitle: 'بنية الموقع:',
      homeLabel: 'الرئيسية',
      archLabel: 'البنية',
      repoTitle: 'المستودع المصدر:',
      unknown: 'أمر غير معروف:'
    }
  };

  var t = STRINGS[langCode()] || STRINGS.en;
  var COMMANDS_PAD = ['help', 'whoami', 'skills', 'experience', 'security-audit', 'contact', 'cv', 'architecture', 'repo', 'clear'];

  function emit(text) {
    out.appendChild(document.createTextNode(text));
  }

  function emitLine(text, linkLabel, href) {
    emit(text);
    if (linkLabel) {
      var anchor = document.createElement('a');
      anchor.href = href;
      anchor.textContent = linkLabel;
      out.appendChild(anchor);
    }
    emit('\n');
  }

  function resetOutput() {
    out.textContent = '';
  }

  function echoCommand(cmd) {
    emit(PROMPT + ' ' + cmd + '\n');
  }

  function welcome() {
    emit(t.welcome[0] + '\n');
    emit(t.welcome[1] + '\n');
  }

  function help() {
    emit(t.helpTitle + '\n');
    COMMANDS_PAD.forEach(function (name, i) {
      var pad = name;
      while (pad.length < 20) pad += ' ';
      emitLine('  ' + pad + t.helpLines[i]);
    });
    emit(t.helpFooter + '\n');
  }

  function whoami() {
    t.whoami.forEach(function (line) { emit(line + '\n'); });
  }

  function skills() {
    var values = [
      'AWS (EC2, EKS, ECR, IAM, S3, VPC, Lambda)',
      'Docker, Kubernetes, Helm, Kustomize, Istio, OPA, Kyverno',
      'GitLab CI/CD, Jenkins, ArgoCD, Flux CD, GitLab Runners',
      'Terraform, Ansible',
      'Trivy, GitLeaks, Semgrep, OWASP ZAP, SonarQube, Checkov, KubeLinter, Falco, HashiCorp Vault, AWS Secrets Manager',
      'Prometheus, Grafana, Loki, Alertmanager'
    ];
    emit(t.skillsTitle + '\n');
    t.skillsLabels.forEach(function (label, i) { emitLine('  ' + label + ': ' + values[i]); });
  }

  function experience() {
    emit(t.expTitle + '\n');
    t.expLines.forEach(function (line) { emitLine('  ' + line); });
  }

  function securityAudit() {
    emit(t.auditTitle + '\n');
    emitLine("  CSP: default-src 'self'; script-src 'self'; style-src 'self' https://use.fontawesome.com; font-src https://use.fontawesome.com; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests");
    emitLine('  ' + t.auditSri);
    emitLine('  ' + t.auditHeaders);
    emitLine('  security.txt: /.well-known/security.txt (expires 2027-12-31)');
    emitLine('  ' + t.auditPrivacy + ' ' + langPrefix() + '/privacy/');
    emitLine('  ' + t.auditDelivery);
  }

  function contact() {
    emit(t.contactTitle + '\n');
    emitLine('  ' + t.emailLabel + ': rafaabou@gmail.com');
    emitLine('  vCard: /assets/contact/Mohamed-Rafaa-Tounekti.vcf');
  }

  function cv() {
    emit(t.cvTitle + '\n');
    emitLine('  PDF: ', '/assets/cv/cv-' + langCode() + '.pdf', '/assets/cv/cv-' + langCode() + '.pdf');
    emitLine('  JSON Resume: ', '/cv-' + langCode() + '.json', '/cv-' + langCode() + '.json');
    emitLine('  Site: https://devops-devsecops.kdns.fr/');
  }

  function architecture() {
    emit(t.archTitle + '\n');
    emitLine('  ' + t.homeLabel + ': ' + langPrefix() + '/');
    emitLine('  ' + t.archLabel + ': ', langPrefix() + '/architecture/', langPrefix() + '/architecture/');
  }

  function repo() {
    emit(t.repoTitle + '\n');
    emitLine('  GitHub: ', 'https://github.com/rafaabou/Mohamed-Rafaa-Tounekti-WebSite', 'https://github.com/rafaabou/Mohamed-Rafaa-Tounekti-WebSite');
  }

  function clear() {
    resetOutput();
  }

  var commands = {
    'help': help,
    'whoami': whoami,
    'skills': skills,
    'experience': experience,
    'security-audit': securityAudit,
    'contact': contact,
    'cv': cv,
    'architecture': architecture,
    'repo': repo,
    'clear': clear
  };

  function run(rawCmd) {
    var cmd = String(rawCmd).trim().toLowerCase();
    if (cmd === 'clear') {
      resetOutput();
      return;
    }
    var handler = commands[cmd];
    if (typeof handler !== 'function') {
      echoCommand(cmd);
      emit(t.unknown + ' ' + cmd + '\n');
      emit(t.welcome[1] + '\n');
      return;
    }
    echoCommand(cmd);
    handler();
  }

  function onSubmit(event) {
    event.preventDefault();
    var cmd = input.value.trim();
    if (!cmd) {
      return;
    }
    history.push(cmd);
    historyIndex = null;
    run(cmd);
    input.value = '';
    input.focus();
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) {
        return;
      }
      if (historyIndex === null) {
        historyIndex = history.length - 1;
      } else {
        historyIndex = Math.max(0, historyIndex - 1);
      }
      input.value = history[historyIndex];
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === null) {
        return;
      }
      historyIndex = historyIndex + 1;
      if (historyIndex >= history.length) {
        historyIndex = null;
        input.value = '';
      } else {
        input.value = history[historyIndex];
      }
    }
  }

  function init() {
    if (out) {
      welcome();
    }
    if (!input) {
      return;
    }
    input.addEventListener('keydown', onKeyDown);
    if (form) {
      form.addEventListener('submit', onSubmit);
    }
    var buttons = document.querySelectorAll('[data-command]');
    for (var i = 0; i < buttons.length; i++) {
      (function (button) {
        button.addEventListener('click', function () {
          run(button.getAttribute('data-command'));
          input.focus();
        });
      })(buttons[i]);
    }
    input.focus();
  }

  init();
})();
