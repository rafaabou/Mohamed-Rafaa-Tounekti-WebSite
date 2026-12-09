(function () {
  'use strict';

  var out = document.getElementById('terminal-output');
  var form = document.getElementById('terminal-form');
  var input = document.getElementById('terminal-input');

  var PROMPT = 'visitor@rafaa:~$';
  var history = [];
  var historyIndex = null;

  function emit(text) {
    out.appendChild(document.createTextNode(text));
  }

  /* language prefix of the current URL (/ar/cli/ -> /ar), empty at the root */
  function langPrefix() {
    var seg = location.pathname.split('/').filter(Boolean)[0];
    return ['pt', 'en', 'fr', 'ar'].indexOf(seg) !== -1 ? '/' + seg : '';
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
    emit('Welcome to the Mohamed Rafaa Tounekti interactive terminal\n');
    emit('Type `help` to list available commands.\n');
  }

  function help() {
    emit('Available commands:\n');
    emitLine('  help                Show this help');
    emitLine('  whoami              Show the operator profile');
    emitLine('  skills              List technical skills');
    emitLine('  experience          List work experience');
    emitLine('  security-audit      Run the security posture audit');
    emitLine('  contact             Show contact details');
    emitLine('  cv                  Show CV resources');
    emitLine('  architecture        Show site architecture');
    emitLine('  repo                Show the source repository');
    emitLine('  clear               Clear the terminal');
    emit('Type a command and press Enter. Use ArrowUp / ArrowDown for history.\n');
  }

  function whoami() {
    emit('Operator: Mohamed Rafaa Tounekti\n');
    emit('Role: Mid-Level (Pleno) DevOps & DevSecOps Engineer\n');
    emit('Location: Sao Paulo, Brazil (UTC-3)\n');
    emit('Work authorization: Brazil — fully authorized; CPF & CTPS ready for CLT\n');
    emit('Languages: Arabic native, French professional, English professional, Portuguese basic / learning (A2)\n');
  }

  function skills() {
    emit('Technical skills (from the CV):\n');
    emitLine('  Cloud: AWS (EC2, EKS, ECR, IAM, S3, VPC, Lambda)');
    emitLine('  Containers & orchestration: Docker, Kubernetes, Helm, Kustomize, Istio, OPA, Kyverno');
    emitLine('  CI/CD & GitOps: GitLab CI/CD, Jenkins, ArgoCD, Flux CD, GitLab Runners');
    emitLine('  Infrastructure as Code: Terraform, Ansible');
    emitLine('  Security: Trivy, GitLeaks, Semgrep, OWASP ZAP, SonarQube, Checkov, KubeLinter, Falco, HashiCorp Vault, AWS Secrets Manager');
    emitLine('  Monitoring & logging: Prometheus, Grafana, Loki, Alertmanager');
  }

  function experience() {
    emit('Work experience (from the CV):\n');
    emitLine('  DevOps & DevSecOps Engineer — TUNISIE SOFTWARE FACTORY & BE-SOFTILYS (Oct 2024 – Jun 2025)');
    emitLine('  DevOps Engineer — DOPIFY SOFTWARE & TECHNOLOGIES (Jan 2024 – Apr 2024)');
    emitLine('  DevOps Engineer — GEO-TRACKING GROUP (Apr 2022 – Oct 2023)');
    emitLine('  System Administrator — VARIOUS ORGANIZATIONS (Feb 2016 – Jan 2022)');
  }

  function securityAudit() {
    emit('Security audit — static Cloudflare portfolio, no backend\n');
    emitLine('  CSP: default-src \'self\'; script-src \'self\'; style-src \'self\' https://use.fontawesome.com; font-src https://use.fontawesome.com; img-src \'self\' data:; object-src \'none\'; base-uri \'none\'; form-action \'none\'; upgrade-insecure-requests');
    emitLine('  SRI: Font Awesome CSS pinned with integrity + crossorigin');
    emitLine('  Security headers: CSP meta plus platform headers file');
    emitLine('  security.txt: /.well-known/security.txt (expires 2027-12-31)');
    emitLine('  Privacy notice: /privacy/');
    emitLine('  Delivery: static-only site behind Cloudflare, no backend services');
  }

  function contact() {
    emit('Contact:\n');
    emitLine('  Email: rafaabou@gmail.com');
    emitLine('  vCard: /assets/contact/Mohamed-Rafaa-Tounekti.vcf');
  }

  function cv() {
    emit('CV resources — English:\n');
    emitLine('  PDF: ', '/assets/cv/cv-en.pdf', '/assets/cv/cv-en.pdf');
    emitLine('  JSON Resume: ', '/cv-en.json', '/cv-en.json');
    emitLine('  Site: https://devops-devsecops.kdns.fr/');
  }

  function architecture() {
    emit('Site architecture:\n');
    emitLine('  Home: ' + langPrefix() + '/');
    emitLine('  Architecture: ', langPrefix() + '/architecture/', langPrefix() + '/architecture/');
  }

  function repo() {
    emit('Source repository:\n');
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
      emit('Unknown command: ' + cmd + '\n');
      emit('Type `help` to list available commands.\n');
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
