document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('matrix-animation');
    const ctx = canvas.getContext('2d');

    let width, height;
    let columns;
    let yPositions;
    const fontSize = 16;
    const chars = "01";

    function init() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

        columns = Math.floor(width / fontSize);
        yPositions = Array(columns).fill(0);
    }

    function draw() {
        // ================================================ //
        // RASTRO MAIS SUAVE (OPACIDADE AUMENTADA)          //
        // ================================================ //
        ctx.fillStyle = 'rgba(5, 10, 20, 0.1)'; // Estava 0.05, agora apaga mais rápido
        ctx.fillRect(0, 0, width, height);
        
        // ================================================ //
        // COR DA CHUVA ALTERADA PARA BRANCO                //
        // ================================================ //
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; // Cor branca, semi-transparente
        ctx.font = `${fontSize}px "Roboto Mono", monospace`;

        yPositions.forEach((y, index) => {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            const x = index * fontSize;
            ctx.fillText(text, x, y);

            if (y > 100 + Math.random() * 10000) {
                yPositions[index] = 0;
            } else {
                yPositions[index] = y + fontSize;
            }
        });
    }
    
    function animate() {
        draw();
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', init);
    init();
    
    setInterval(draw, 60); // Intervalo um pouco maior para deixar mais suave
});

// Adicione o código da animação Matrix que você já tem aqui...
// Ex: const canvas = document.getElementById('matrix-animation'); ...

// --- INÍCIO DO CÓDIGO DE TRADUÇÃO ---

const translations = {
    'pt': {
        pageTitle: 'William Gomes | Engenheiro de Hardware & Software',
        navAbout: 'SOBRE',
        navSkills: 'HABILIDADES',
        navExperience: 'EXPERIÊNCIA',
        navCourses: 'CURSOS',
        navEducation: 'FORMAÇÃO',
        navContact: 'CONTATO',
        heroName: 'WILLIAM DOS SANTOS GOMES',
        heroSubtitle: 'Desenvolvedor Fullstack | Engenheiro de Hardware | Embarcados',
        aboutTitle: 'Resumo Profissional',
        aboutText: 'Desenvolvedor com experiência no ciclo completo de projetos, do firmware em C/C++ para sistemas embarcados à construção de soluções Fullstack com React, Node.js e TypeScript. Experiência em automação industrial, integração de protocolos IoT (OCPP, MQTT) e desenvolvimento de dashboards para análise de dados. Vivência sólida em ambientes Linux, metodologias ágeis e cultura Maker, com histórico em ensino técnico de robótica, visão computacional e impressão 3D.',
        skillsTitle: 'Habilidades Técnicas',
        skillsLangTitle: 'Linguagens & Scripts',
        skillsWebTitle: 'Web & Mobile',
        skillsWebTest: 'Testes: Jest, Cypress, SuperTest',
        skillsWebDB: 'DBs: SQL Server & Firebase',
        skillsIotTitle: 'Embarcados & IoT',
        skillsIotBoards: 'Placas: ESP32, ESP8266, STM32, Arduino',
        skillsIotProtocols: 'Protocolos: MQTT, LoRaWAN, Sigfox, OCPP',
        skillsIotOS: 'OS: Linux Embarcado, FreeRTOS, NuttX',
        skillsIotCV: 'Visão Computacional (OpenCV, MediaPipe)',
        skillsToolsTitle: 'Ferramentas & Design',
        skillsToolsVirt: 'Virtualização: Docker / Docker Compose',
        skillsToolsMonitor: 'Monitoramento: Prometheus',
        skillsToolsElec: 'Eletrônica: Altium, Proteus, Multisim',
        skillsToolsCad: 'CAD/3D: Solid Edge, Fusion360, Impressão 3D',
        skillsToolsMeth: 'Metodologias: Scrum & Kanban',
        experienceTitle: 'Experiência Profissional',
        expNeoRole: 'Desenvolvedor Fullstack | Neo Engenharia',
        expNeoDesc: 'Desenvolvimento de soluções web e mobile (React, Node.js, TypeScript, SQL Server) e implantação de testes unitários com Docker e CI/CD com GitLab.',
        expKuaraRole: 'Desenvolvedor Fullstack | KUARA Soluções em Energia Fotovoltaica',
        expKuaraDesc: 'Integração do protocolo OCPP em carregadores de veículos elétricos (Node.js, TypeScript, React Native) e desenvolvimento de dashboards de análise de consumo (React.js, Python).',
        expStartRole: 'Engenheiro de Hardware | Start Manaus',
        expStartDesc: 'Desenvolvimento de firmware bare-metal (C), interfaces desktop (C#) e prototipagem de hardware com Altium. Liderei o projeto de um visor digital inteligente para motocicletas com atualização OTA.',
        expRedeRole: 'Técnico em Automação | Rede Industrial',
        expRedeDesc: 'Desenvolvimento de firmware para ESP8266 (C/C++) e sistemas web/mobile (Node.js, Laravel, React Native, Flutter) para monitoramento de fluxo de pessoas.',
        expDigitronRole: 'Desenvolvedor em Automação | Digitron',
        expDigitronDesc: 'Programação de CLPs com linguagem Ladder e prototipação de sistemas de monitoramento industrial com Android e ESP8266 (C/C++).',
        expManaosRole: 'Professor Técnico | Manaós Tech',
        expManaosDesc: 'Ministrei aulas de Visão Computacional (OpenCV), Robótica (Lego EV3), Cultura Maker (Arduino) e programação Python, do básico a bibliotecas como Flask e Matplotlib.',
        expFmmRole: 'Monitor Técnico | Fundação Matias Machline',
        expFmmDesc: 'Instrutor de desenvolvimento mobile (React, React Native com Firebase/Flask) e sistemas embarcados (ESP32, Arduino, Raspberry Pi, MQTT). Co-orientei projetos finais em Visão Computacional e eletrônica.',
        expIcbeuRole: 'Estagiário Cultura Maker | Instituto Cultural Brasil-Estados Unidos',
        expIcbeuDesc: 'Responsável pela manutenção de impressoras 3D (Ender 3, Creality K1, etc.) e criação de projetos para o espaço Maker. Realizei oficinas de Cultura Maker para crianças e adolescentes.',
        coursesTitle: 'Cursos e Certificações',
        coursesIotTitle: 'Sistemas Embarcados & IoT',
        coursesIotProf: 'Sistemas Embarcados Profissionais - Udemy',
        coursesIotEsp32: 'ESP32 para Desenvolvedores - Udemy',
        coursesIotRpi: 'Raspberry para quem quer projetar - Udemy',
        coursesIotLinux: 'Linux para Embarcados - Udemy',
        coursesWebTitle: 'Desenvolvimento Web & Mobile',
        coursesOtherTitle: 'Outras Tecnologias',
        coursesOtherCV: 'OpenCV - Visão Computacional - Udemy',
        coursesOtherDev: 'DevTitans - Embarcados com Android e Linux (não concluído)',
        coursesOtherLang: 'Língua Inglesa - Intermediário/Avançado',
        educationTitle: 'Formação Acadêmica',
        eduIfamTitle: 'Bacharelado em Engenharia de Software',
        eduIfamDate: '2023 - 2026 (Cursando)',
        eduUniasselviTitle: 'Bacharelado em Engenharia de Software',
        eduUniasselviDate: '2024 - Atual',
        eduFmmTitle: 'Ensino Médio Técnico em Mecatrônica',
        eduFmmDate: '2020 - 2022 (Concluído) | Destaque da Turma',
        contactTitle: 'Contato',
        contactText: 'Disponível para novos desafios e colaborações. Vamos conectar nossos circuitos e criar algo inovador.',
        contactButton: 'INICIAR COMUNICAÇÃO',
        footerText: '© 2025 WILLIAM DOS SANTOS GOMES. SISTEMA OPERACIONAL.'
    },
    'en': {
        pageTitle: 'William Gomes | Hardware & Software Engineer',
        navAbout: 'ABOUT',
        navSkills: 'SKILLS',
        navExperience: 'EXPERIENCE',
        navCourses: 'COURSES',
        navEducation: 'EDUCATION',
        navContact: 'CONTACT',
        heroName: 'WILLIAM DOS SANTOS GOMES',
        heroSubtitle: 'Fullstack Developer | Hardware Engineer | Embedded Systems',
        aboutTitle: 'Professional Summary',
        aboutText: 'Developer with experience in the full project lifecycle, from C/C++ firmware for embedded systems to building Fullstack solutions with React, Node.js, and TypeScript. Experience in industrial automation, IoT protocol integration (OCPP, MQTT), and developing data analysis dashboards. Solid experience in Linux environments, agile methodologies, and Maker culture, with a background in teaching technical robotics, computer vision, and 3D printing.',
        skillsTitle: 'Technical Skills',
        skillsLangTitle: 'Languages & Scripting',
        skillsWebTitle: 'Web & Mobile',
        skillsWebTest: 'Testing: Jest, Cypress, SuperTest',
        skillsWebDB: 'DBs: SQL Server & Firebase',
        skillsIotTitle: 'Embedded & IoT',
        skillsIotBoards: 'Boards: ESP32, ESP8266, STM32, Arduino',
        skillsIotProtocols: 'Protocols: MQTT, LoRaWAN, Sigfox, OCPP',
        skillsIotOS: 'OS: Embedded Linux, FreeRTOS, NuttX',
        skillsIotCV: 'Computer Vision (OpenCV, MediaPipe)',
        skillsToolsTitle: 'Tools & Design',
        skillsToolsVirt: 'Virtualization: Docker / Docker Compose',
        skillsToolsMonitor: 'Monitoring: Prometheus',
        skillsToolsElec: 'Electronics: Altium, Proteus, Multisim',
        skillsToolsCad: 'CAD/3D: Solid Edge, Fusion360, 3D Printing',
        skillsToolsMeth: 'Methodologies: Scrum & Kanban',
        experienceTitle: 'Professional Experience',
        expNeoRole: 'Fullstack Developer | Neo Engenharia',
        expNeoDesc: 'Development of web and mobile solutions (React, Node.js, TypeScript, SQL Server) and implementation of unit tests with Docker and CI/CD with GitLab.',
        expKuaraRole: 'Fullstack Developer | KUARA Photovoltaic Energy Solutions',
        expKuaraDesc: 'Integration of the OCPP protocol in electric vehicle chargers (Node.js, TypeScript, React Native) and development of consumption analysis dashboards (React.js, Python).',
        expStartRole: 'Hardware Engineer | Start Manaus',
        expStartDesc: 'Development of bare-metal firmware (C), desktop interfaces (C#), and hardware prototyping with Altium. Led the project of a smart digital display for motorcycles with OTA updates.',
        expRedeRole: 'Automation Technician | Rede Industrial',
        expRedeDesc: 'Firmware development for ESP8266 (C/C++) and web/mobile systems (Node.js, Laravel, React Native, Flutter) for people flow monitoring.',
        expDigitronRole: 'Automation Developer | Digitron',
        expDigitronDesc: 'PLC programming with Ladder language and prototyping of industrial monitoring systems with Android and ESP8266 (C/C++).',
        expManaosRole: 'Technical Teacher | Manaós Tech',
        expManaosDesc: 'Taught classes on Computer Vision (OpenCV), Robotics (Lego EV3), Maker Culture (Arduino), and Python programming, from basics to libraries like Flask and Matplotlib.',
        expFmmRole: 'Technical Monitor | Fundação Matias Machline',
        expFmmDesc: 'Instructor for mobile development (React, React Native with Firebase/Flask) and embedded systems (ESP32, Arduino, Raspberry Pi, MQTT). Co-mentored final projects in Computer Vision and electronics.',
        expIcbeuRole: 'Maker Culture Intern | Instituto Cultural Brasil-Estados Unidos',
        expIcbeuDesc: 'Responsible for the maintenance of 3D printers (Ender 3, Creality K1, etc.) and creating projects for the Maker space. Conducted Maker Culture workshops for children and teenagers.',
        coursesTitle: 'Courses and Certifications',
        coursesIotTitle: 'Embedded Systems & IoT',
        coursesIotProf: 'Professional Embedded Systems - Udemy',
        coursesIotEsp32: 'ESP32 for Developers - Udemy',
        coursesIotRpi: 'Raspberry for designers - Udemy',
        coursesIotLinux: 'Embedded Linux - Udemy',
        coursesWebTitle: 'Web & Mobile Development',
        coursesOtherTitle: 'Other Technologies',
        coursesOtherCV: 'OpenCV - Computer Vision - Udemy',
        coursesOtherDev: 'DevTitans - Embedded with Android and Linux (not completed)',
        coursesOtherLang: 'English Language - Intermediate/Advanced',
        educationTitle: 'Academic Education',
        eduIfamTitle: 'Bachelor\'s in Software Engineering',
        eduIfamDate: '2023 - 2026 (Ongoing)',
        eduUniasselviTitle: 'Bachelor\'s in Software Engineering',
        eduUniasselviDate: '2024 - Present',
        eduFmmTitle: 'Technical High School in Mechatronics',
        eduFmmDate: '2020 - 2022 (Completed) | Class Highlight',
        contactTitle: 'Contact',
        contactText: 'Available for new challenges and collaborations. Let\'s connect our circuits and create something innovative.',
        contactButton: 'START COMMUNICATION',
        footerText: '© 2025 WILLIAM DOS SANTOS GOMES. OPERATING SYSTEM.'
    }
};

const langPt = document.getElementById('lang-pt');
const langEn = document.getElementById('lang-en');

const setLanguage = (language) => {
    // Busca todos os elementos que possuem o atributo 'data-translate-key'
    document.querySelectorAll('[data-translate-key]').forEach(element => {
        const key = element.getAttribute('data-translate-key');
        // Atualiza o texto do elemento com a tradução correspondente
        if (translations[language][key]) {
            element.innerText = translations[language][key];
        }
    });

    // Atualiza a classe 'active' no seletor de idioma
    if (language === 'en') {
        langEn.classList.add('active');
        langPt.classList.remove('active');
        document.documentElement.lang = 'en';
    } else {
        langPt.classList.add('active');
        langEn.classList.remove('active');
        document.documentElement.lang = 'pt-BR';
    }
    
    // Salva a preferência de idioma do usuário no navegador
    localStorage.setItem('language', language);
};

// Adiciona os eventos de clique nos botões de idioma
langPt.addEventListener('click', () => setLanguage('pt'));
langEn.addEventListener('click', () => setLanguage('en'));

// Verifica se há um idioma salvo no navegador e aplica ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('language') || 'pt'; // 'pt' como padrão
    setLanguage(savedLanguage);
});