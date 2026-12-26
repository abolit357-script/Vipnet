// Full English translation mirroring src/data/siteData.js faithfully.
// No invented stats, claims, or testimonials; [À COMPLÉTER] markers preserved as [TO BE COMPLETED].

export const SITE_EN = {
  name: 'VIPNET',
  tagline: 'Solutions & Service Provider',
  emailPlaceholder: '[TO BE COMPLETED]',
  phone: '+225 27 22 52 62 00',
  phoneSecondary: '+225 27 20 25 69 09',
  phoneFooter: '+ 225 27 22 52 62 00',
  address: 'Cocody 2 Plateaux, Boulevard des Martyrs, 06 BP 6252 Abidjan 06',
  copyright: '© 2021 VIPNET CI, All Rights Reserved.',
  footerAbout:
    "Today VIPNET, the 3rd Internet Service Provider and 1st Alternative Operator in Côte d'Ivoire, is a company undergoing major transformation following recent reorganizations.",
  socials: [
    { name: 'Facebook', url: 'https://www.facebook.com/VIPNET.CI/' },
    { name: 'Twitter', url: 'https://twitter.com/VIPNET_CI' },
    { name: 'Instagram', url: 'https://www.instagram.com/vipnet_ci/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/vipnet-sa/' },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UCeWW2LZSjcWRET8njgi0pcg' },
  ],
}

export const NAV_MENU_EN = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/a-propos' },
  {
    label: 'Products & Services',
    children: [
      { label: 'Internet Access', to: '/acces-internet' },
      { label: 'Interconnection', to: '/interconnexion' },
      { label: 'Colocation', to: '/colocation' },
      { label: 'Cloud Computing', to: '/cloud-computing' },
      { label: 'Telecom/VoIP', to: '/telecom-voip' },
      { label: 'Web Hosting', to: '/web-hosting' },
    ],
  },
  {
    label: 'Our Solutions',
    children: [
      { label: 'Individuals & Residential', to: '/particuliers-residentiels' },
      { label: 'SMEs', to: '/pme' },
      { label: 'Enterprise', to: '/grands-comptes' },
      { label: 'Carrier Wholesale', to: '/carrier-wholesale' },
    ],
  },
  { label: 'Contact', to: '/contacts' },
]

export const HOME_DATA_EN = {
  messages: [
    {
      id: 'valeurs',
      title: 'PROXIMITY, INNOVATION, DYNAMISM AND RESPONSIVENESS.',
      lines: ['PROXIMITY,', 'INNOVATION,', 'DYNAMISM AND', 'RESPONSIVENESS.'],
      body: 'These are the values that define VIPNET in its collaboration with its valued customers for nearly 22 years.',
      buttons: [
        { label: 'See more', to: '/a-propos', variant: 'primary' },
        { label: 'Contact', to: '/contacts', variant: 'ghost' },
      ],
    },
    {
      id: 'connexion',
      title: 'WE CONNECT YOU',
      lines: ['WE CONNECT', 'YOU'],
      body: 'Experience a better and unique broadband internet service, private enterprise networks, and dedicated internet access.',
      buttons: [
        { label: 'See more', to: '/acces-internet', variant: 'primary' },
        { label: 'Contact', to: '/contacts', variant: 'ghost' },
      ],
    },
    {
      id: 'contact',
      title: 'CONTACT US',
      lines: ['CONTACT', 'US'],
      body: 'Have a need? A suggestion? A quote request? We are available 24/7.',
      buttons: [{ label: 'See more', to: '/contacts', variant: 'primary' }],
    },
  ],
  history: {
    title: 'VIPNET has over 20 years of experience',
    body: 'with a current share capital of 304 million CFA francs, since forming a capital partnership with FONDS CAURIS CROISSANCE II on September 4, 2013, and expanding its scope following its selection as the exclusive telecom operator of VITIB in 2020.',
    cta: { label: 'See more', to: '/a-propos' },
  },
  products: {
    title: 'Our products and services',
    intro:
      'VIPNET provides innovative offers and products tailored to all your needs, backed by exclusive quality service.',
    items: [
      {
        title: 'Internet Access',
        body: 'VIPNET internet access offers rely on our operator integration model, giving you maximum choice and flexibility in access technologies.',
        to: '/acces-internet',
        illustration: 'internet',
      },
      {
        title: 'Telecom / VoIP',
        body: 'With extensive experience in integrating Voice, Data, and Video solutions, VIPNET helps businesses boost productivity.',
        to: '/telecom-voip',
        illustration: 'voip',
      },
      {
        title: 'Cloud Computing',
        body: 'As a major player in IT transformation, we position ourselves as a trusted Cloud service operator and virtual infrastructure integrator capable of meeting Cloud computing needs.',
        to: '/cloud-computing',
        illustration: 'cloud',
      },
    ],
    extraLinks: [
      { label: 'Interconnection', to: '/interconnexion' },
      { label: 'Colocation', to: '/colocation' },
      { label: 'Web Hosting', to: '/web-hosting' },
    ],
  },
  figures: [
    { value: 22, label: 'Years of existence' },
    { value: 500, label: 'Completed projects' },
    { value: 100, label: 'Concepts' },
    { value: 200, label: 'Clients and partners' },
  ],
  hosting: {
    title: 'Web Hosting',
    body: 'VIPNET supports you in searching for and managing your domain name. Benefit from a wide range of extensions at the best price. Our close collaboration with major registries and hundreds of satisfied clients speak to our experience and expertise.',
    cta: { label: 'Read more', to: '/web-hosting' },
  },
  solutions: {
    title: 'Our Solutions',
    intro:
      'VIPNET’s portfolio covers Telecommunications, Internet, and related services for individuals, residential customers, SMEs, NGOs, public administrations, large enterprises, and international institutions.',
    items: [
      {
        title: 'Enterprise',
        body: 'With stable telecom solutions (VSAT, RADIO, CABLE, FIBER OPTICS), VIPNET lets you access the internet and interconnect remote offices nationally and internationally at your chosen bandwidth, improving resource sharing.',
        to: '/grands-comptes',
        illustration: 'enterprise',
      },
      {
        title: 'SMEs',
        body: 'Access your company’s IT tools and resources continuously with Ultra-High-Speed connectivity. Discover our private VPN MPLS solution for fully isolated and secure multi-site interconnection, plus hosting, HDI, and fiber internet.',
        to: '/pme',
        illustration: 'pme',
      },
      {
        title: 'Individuals & Residential',
        body: 'VIPNET internet access offers rely on our operator integration model, giving you maximum choice and flexibility in technologies so you can select the connectivity method that fits you best.',
        to: '/particuliers-residentiels',
        illustration: 'home',
      },
      {
        title: 'Carrier Wholesale',
        body: 'VIPNET Carrier Wholesale is designed for private and public enterprises, national and international institutions, and professionals across all sectors nationwide. These Last Mile links run on a fully resilient backbone with a ring of 3 core 10GE POPs.',
        to: '/carrier-wholesale',
        illustration: 'wholesale',
      },
    ],
  },
  contactFormTitle: 'Write to us using this form',
}

export const ABOUT_DATA_EN = {
  breadcrumb: 'About',
  title: 'Our company',
  illustration: 'cables',
  paragraphs: [
    "Originally the commercial brand for the Internet & Networks activities of Groupe AFRIQUE TECHNOLOGIES & SERVICES (ATS) in Côte d'Ivoire, VIPNET is a telecommunications operator whose core business is providing Internet Access and Services through nationwide broadband coverage.",
    'VIPNET has over 20 years of existence, with a current share capital of 304 million CFA francs, since forming a capital partnership with FONDS CAURIS CROISSANCE II on September 4, 2013, and expanding its scope following its selection as the exclusive telecom operator of VITIB in 2020.',
    'The use of advanced technologies and high-quality equipment has enabled VIPNET to deploy a robust and reliable network and offer its customers broadband internet access and cutting-edge telecom services.',
    "Thanks to the dynamism and responsiveness of its team and its proximity to customers, VIPNET has become one of the leading internet service providers in Côte d'Ivoire.",
  ],
  acquisTitle: 'Our strengths',
  acquis: [
    {
      title: 'Regulation and ARTCI Authorizations:',
      items: [
        'Internet and Telecom Service Provider Licenses and Approvals;',
        'Authorization to Operate Radio Frequencies:',
        '3.5 GHz, 10, 11, and 18 GHz bands (BWA, WiMax, LTE, Microwave, VSAT, etc.);',
        'Approvals for the sale of Network & Telecom hardware and equipment.',
      ],
    },
    {
      title: 'Data Center & 24/7 Operations Center:',
      items: [
        'NOC (Network Operation Center), 24/7 Management and Monitoring of Service platforms and the network;',
        '24/7 Supervision of Critical Customer Infrastructures;',
        'Next-generation datacenter.',
      ],
    },
    {
      title: 'International Broadband Capacity:',
      items: [
        'VIPNET has been connected to the SAT3 cable since 2004',
        'Connection to the WACS cable has been operational since 2013 with a current capacity of 2.5 Gbps (STM16);',
        'Connection to the MAIN cable was completed in January 2020 with an initial capacity of 155 Mbps (STM1), currently being upgraded to 1 Gbps',
      ],
    },
  ],
  valuesTitle: 'Values',
  values: [
    {
      title: 'Rigor',
      body: 'The precision of our profession demands the highest professional conscience and rigor. They translate into a high level of expertise and unwavering vigilance in quality.',
    },
    {
      title: 'Transparency',
      body: 'Transparency, sincerity, and openness to dialogue characterize VIPNET’s communication policy. VIPNET strives to provide reliable and relevant information to objectively assess the group’s performance across its areas of expertise.',
    },
    {
      title: 'Respect',
      body: 'Respect is a core value of VIPNET’s culture. It encompasses respect for oneself, others, ideas, company laws and regulations, and the environment.',
    },
    {
      title: 'Solidarity',
      body: 'Solidarity is a central value that unites behaviors and actions through strong founding principles, aligning them with VIPNET’s vision.',
    },
    {
      title: 'Customer satisfaction',
      body: 'Essential to our company’s growth, sustainability, and ability to meet our commitments to stakeholders, customer satisfaction mobilizes all of VIPNET’s resources and skills.',
    },
    {
      title: 'Support',
      body: 'We are continuously committed to being available — both for our colleagues and for our partners and customers.',
    },
  ],
}

export const SERVICE_PAGES_EN = {
  '/acces-internet': {
    breadcrumb: 'Internet Access',
    title: 'Internet Access',
    illustration: 'internet',
    sections: [
      {
        heading: 'Residential or Broadband Internet',
        paragraphs: [
          'VIPNET’s consumer internet access offers rely on our operator integration model, giving you choice, direct access, and flexibility.',
          'They are notably reflected by the following values:',
        ],
        details: [
          {
            title: 'Flexibility',
            body: 'When your needs evolve, the service can simply be adapted. We guide you through all options and procedures to achieve the change you want, whenever you want it.',
          },
          {
            title: 'Service uptime',
            body: 'Our services can be engineered for high availability. The service is managed 24/7, enabling us to resolve issues as quickly as possible to minimize impact on your organization.',
          },
          {
            title: 'The best-suited solution',
            body: 'Thanks to a wide range of access technologies (Radio, VSAT, and FIBER), we can design a reliable, high-performance custom service.',
          },
          {
            title: 'Advantage',
            body: 'Wide range of access types. Choose the access technology that best meets your site’s performance, reliability, and cost requirements.',
          },
          {
            title: '24/7 Management',
            body: 'Proactive service monitoring and maintenance shorten resolution times for changes or outages.',
          },
        ],
      },
      {
        heading: 'Enterprise (Leased Lines)',
        paragraphs: [
          'VIPNET Dedicated Internet solutions (VIPNET LS) deliver optimal efficiency through an unshared internet connection running across our robust infrastructure. Our exceptional service and personalized after-sales support strengthen your business while generating cost savings.',
          'This broadband internet connectivity is available at 5 Mbps, 20 Mbps, 100 Mbps, and higher as needed, guaranteeing secure and reliable transmissions across VIPNET’s network coverage.',
          'VIPNET LS adapts to the strictest enterprise security requirements. We operate a world-class internet infrastructure.',
        ],
        details: [
          {
            title: 'Flexibility',
            body: 'As your needs grow, your service adapts easily — whether by adding bandwidth or migrating to another access technology or network design. We guide you through every option and procedure.',
          },
          {
            title: 'Service uptime',
            body: 'Our services can be designed with high availability and are managed 24/7 to resolve incidents quickly and minimize impact on your operations.',
          },
          {
            title: 'Business benefits',
            body: 'Wide range of access types. Choose the connectivity that best meets your site’s performance, reliability, and budget requirements.',
          },
          {
            title: 'Adaptable availability',
            body: 'Combine any access technologies with any operators to achieve optimal uptime.',
          },
          {
            title: '24/7 Management',
            body: 'Proactive monitoring and maintenance reduce resolution times for changes or outages.',
          },
          {
            title: 'Real-time QoS support',
            body: 'Where technically possible, prioritizing voice packets for VoIP providers ensures end-to-end call quality.',
          },
          {
            title: 'The best-suited solution',
            body: 'With Radio, VSAT, and FIBER access technologies, we build tailored solutions aligned with your organization’s cost, performance, and reliability goals.',
          },
          {
            title: 'Online portal management tools',
            body: 'Increase control and visibility with tools covering service performance, inventory, billing, orders, and incident management.',
          },
        ],
      },
      {
        heading: 'Custom and temporary offers',
        paragraphs: [
          'Temporary or Short-Term Internet: ADSL, WIRELESS DSL, VSAT, temporary and event telecom solutions. We set up tailored telecom services for events, conferences, trade shows, and concerts, as well as temporary connections for construction sites, short-term offices, and backup links.',
        ],
        bullets: [
          'WIRELESS DSL',
          'VSAT Internet',
          'Fiber optics',
          'WIFI & HOTSPOT',
          'Temporary Collaborative Spaces',
        ],
      },
    ],
  },

  '/interconnexion': {
    breadcrumb: 'Interconnection',
    title: 'Interconnection',
    illustration: 'enterprise',
    sections: [
      {
        heading: 'Interconnection or private enterprise networks',
        paragraphs: [
          'Networking has become mission-critical for multi-site companies, affiliated federations, and public bodies. Drawing on extensive experience across businesses of all sizes, VIPNET has identified the core recurring requirements of modern enterprise networks.',
        ],
        subheadings: [
          {
            title: 'Features',
            bullets: [
              'Site interconnection',
              'Isolated traffic on a secure network',
              'Static IP address included',
              'QoS (Quality of Service)',
              'Easy bandwidth scaling',
              'MPLS/VPN: immediate benefits',
            ],
          },
        ],
        details: [
          {
            title: 'Easy scalability:',
            body: 'Remote sites are interconnected via VIPNET’s network. Centralized management and flexible evolution cut costs and deployment times for every new site.',
          },
          {
            title: 'Strong foundations for the future:',
            body: 'From there, additional services can be deployed seamlessly, such as:',
          },
          {
            title: 'VoIP telephony solution:',
            body: 'Professional telephony with optimal quality of service guaranteed by VIPNET. As a recognized operator and integrator, VIPNET supports your VoIP deployments (IPBX and CENTREX).',
          },
          {
            title: 'Business continuity (BCP) and disaster recovery (DRP):',
            body: 'MPLS / VPN facilitates DRP/BCP implementation and safeguards your company’s resources.',
          },
          {
            title: 'Redundancy and secured access points:',
            body: 'On an MPLS / VPN network, VIPNET can blend multiple access technologies to deliver a bespoke service matching your needs.',
          },
        ],
      },
      {
        heading: 'VIPCONNECT — Interconnection via VSAT, RADIO, Fiber Optics',
        paragraphs: [
          'VIPNET is your partner for interconnecting all your locations using technologies tailored to every situation, based on VSAT, Fiber Optics, and Broadband Wireless Access (Radio).',
        ],
        details: [
          {
            title: 'VSAT Interconnection',
            body: 'VSAT delivers tailored services such as Broadband Internet, remote site interconnection, VoIP telephony, and videoconferencing. Deployment is fast and well-suited for remote areas.',
            bullets: [
              'Available anywhere (within satellite coverage).',
              'High reliability and service availability.',
              'Flexible and scalable solution.',
            ],
          },
          {
            title: 'Fiber Optic Interconnection',
            body: 'Fiber Optics enable instant communication across your sites (from 2 to more than 50 locations). Application exchanges become seamless, accelerating collaboration and simplifying IT architecture.',
          },
          {
            title: 'Radio Interconnection',
            body: 'VIPNET radio interconnection lets clients exchange data quickly and securely across multiple sites: LAN (Local Access Network) interconnection · WAN (Wide Access Network) interconnection · Network engineering and configuration services.',
          },
        ],
      },
      {
        heading: 'Advantages',
        paragraphs: ['Why choose remote site interconnection technologies'],
        bullets: [
          'Data security with encryption protocols',
          'Long-lasting investment',
          'Simplified infrastructure',
          'Easier administration and mobility',
          'Smooth integration with your information system',
        ],
      },
    ],
  },

  '/colocation': {
    breadcrumb: 'Colocation',
    title: 'Colocation',
    illustration: 'datacenter',
    sections: [
      {
        heading: 'Host your servers in a secure facility',
        paragraphs: [
          'Host your servers in a secure room. VIPNET colocation spaces offer Tier-1 connectivity with a wide range of network options, cross-connects, and usage alerts. Our open, security-first approach includes 24/7/365 access with biometric security.',
        ],
      },
      {
        heading: 'Benefits for your business',
        bullets: [
          'Weather-resistant infrastructure.',
          'Isolated, highly secured power supply',
          'High-speed data transmission',
          'Primary power backed by N+1 backup generators',
          'Dedicated IT room air conditioning',
          'Containment aisle for maximum cooling efficiency',
          'Redundant PDUs backed by high-capacity UPS',
          'Proactive and guaranteed',
        ],
        paragraphs: [
          'VIPNET guarantees 100% network and power availability. During maintenance and upgrades, we ensure zero impact on your systems and keep you informed at every step.',
        ],
      },
    ],
  },

  '/cloud-computing': {
    breadcrumb: 'Cloud Computing',
    title: 'Cloud Computing',
    illustration: 'cloud',
    sections: [
      {
        heading: 'Cloud service operator',
        paragraphs: [
          'As a major player in IT transformation, we position ourselves as a trusted Cloud service operator and virtual infrastructure integrator serving organizations of all sizes.',
        ],
      },
      {
        heading: 'Vipnet cloud for business',
        paragraphs: [
          'Designs, operates, and delivers a full range of Infrastructure as a Service (IaaS) in a virtual private cloud (pooled resources with dedicated security accessible via Internet or VPN), industrializes storage platforms and Cloud products to optimize IT investment, and supports businesses in hybrid cloud transformation through a unified management portal with end-to-end security.',
        ],
      },
      {
        heading: 'Controlled costs and resources',
        paragraphs: [
          'Shift capital expenditure (Capex) into operating expenditure (Opex) without bearing the upfront burden of owning IT hardware and infrastructure.',
          'Eliminate costly fixed assets, pay strictly for what you consume, shorten deployment lead times even during traffic peaks, accelerate time-to-market with business continuity guarantees, and reinvest your savings into innovation.',
        ],
      },
      {
        heading: 'Guaranteed high performance and end-to-end security',
        paragraphs: [
          'We deliver high service levels (99.95% on the Flexible Computing Services line).',
          'End-to-end data security is built into our offers by design.',
          'Your data is protected throughout its entire lifecycle, from creation to archiving.',
        ],
      },
    ],
  },

  '/telecom-voip': {
    breadcrumb: 'Telecom/VoIP',
    title: 'Telecom / VoIP',
    illustration: 'voip',
    sections: [
      {
        heading: 'VoIP Integration',
        paragraphs: [
          'With extensive experience integrating Voice, Data, and Video solutions, VIPNET helps companies improve productivity and capitalize on their IT and telecom infrastructure through Voice-Data convergence.',
          'Both operator and integrator, VIPNET delivers hosted telephony (ToIP as a Service) or on-premise deployments. Cutting costs dramatically, businesses benefit from solutions such as:',
        ],
        bullets: [
          'Virtual switchboard (PBX),',
          'IP call center,',
          'CTI (Computer Telephony Integration),',
          'Fax to mail...',
        ],
      },
    ],
  },

  '/web-hosting': {
    breadcrumb: 'Web Hosting',
    title: 'Web Hosting',
    illustration: 'hosting',
    sections: [
      {
        heading: 'Domain Names and Email',
        paragraphs: [
          'Your online success starts with your domain name. VIPNET helps you search for and manage your domain across a wide choice of extensions at competitive rates, backed by close partnerships with leading registries and hundreds of satisfied customers.',
          'Join VIPNET and enjoy services included in our plans:',
        ],
        bullets: [
          'Redirects, complete domain management, subdomain creation,',
          'Always competitive pricing,',
          '24/7 expert support.',
        ],
      },
      {
        heading: 'Communicate professionally',
        paragraphs: [
          'VIPNET messaging and collaboration solutions provide custom email addresses like [TO BE COMPLETED: example address], reinforcing credibility and brand recognition with generous storage.',
          'High-performance antispam filtering removes unwanted mail, with support for custom whitelists and blacklists.',
          'A catch-all collector even recovers emails sent to you with a typo in the address, so you never miss an important message.',
        ],
      },
      {
        heading: 'Website / FTP',
        paragraphs: [
          'Finding reliable hosting for your website should always be effortless.',
          'Our offers include:',
        ],
        bullets: [
          '2 GB+ hosting storage',
          'Free domain name',
          'Subdomains',
          'Unlimited traffic',
          'Antivirus + antispam protection on email accounts',
          'No ads placed on your site',
          'Free 7/7 technical support',
        ],
        closingParagraphs: [
          'We deliver personal, dependable service for all your web projects. Our hosting is affordable, fast, and professional, tuned on trusted software for optimal performance and security.',
          'Our server architecture guarantees record uptime, with capacity proactively expanded ahead of demand.',
        ],
      },
    ],
  },

  '/particuliers-residentiels': {
    breadcrumb: 'Individuals & Residential',
    title: 'Individuals & Residential',
    illustration: 'home',
    sections: [
      {
        heading: 'Consumer offers',
        paragraphs: [
          'VIPNET provides innovative offers and products tailored to all your needs, backed by exclusive quality service.',
        ],
        details: [
          {
            title: 'Wireless DSL',
            body: 'Enjoy faster internet speeds up to 20 Mbps, including installation fees.',
            note: 'Prices shown subject to site survey',
          },
          {
            title: 'FTTH',
            body: 'Coming soon',
          },
        ],
      },
    ],
  },

  '/pme': {
    breadcrumb: 'SMEs',
    title: 'SMEs',
    illustration: 'pme',
    sections: [
      {
        heading: 'WIRELESS DSL Office offers',
        paragraphs: [
          'VIPNET provides innovative offers and products tailored to all your needs, backed by exclusive quality service.',
          'WIRELESS DSL Office with higher internet speeds exceeding 50 Mbps, including installation fees as defined in your contract.',
        ],
        note: 'Pricing is subject to site survey',
      },
      {
        heading: 'Web Hosting',
        paragraphs: [
          'For greater online visibility, VIPNET offers cost-effective hosting and domain name packages including databases and email accounts.',
        ],
      },
      {
        heading: 'Subscription Requirements',
        bullets: [
          'Advance payment',
          'Copy of RCCM',
          'Copy of DFE',
          'CIE or SODECI utility bill / or Lease Agreement',
          'ID document of legal representative',
          'Bank details (RIB)',
        ],
      },
    ],
  },

  '/grands-comptes': {
    breadcrumb: 'Enterprise',
    title: 'Enterprise',
    illustration: 'enterprise',
    sections: [
      {
        heading: 'Vipconnect',
        paragraphs: [
          'Through stable telecom solutions (VSAT, RADIO, CABLE, FIBER OPTICS), VIPNET lets you interconnect remote offices nationally and internationally at your chosen bandwidth. Interconnection via VSAT, BWA, WIRELESS DSL, and Fiber Optics.',
          'VIPNET is your partner for connecting all your facilities with the right technology for each distance — VSAT and Fiber Optics for long distances, Broadband Wireless Access (BWA), WIRELESS DSL, and Fiber Optics for short and medium distances.',
        ],
        details: [
          {
            title: 'VSAT Interconnection',
            body: 'VSAT provides tailored services including Broadband Internet, remote office interconnection, VoIP telephony, and videoconferencing, with rapid deployment.',
            bullets: [
              'Cost-competitive solution.',
              'Available anywhere within satellite coverage.',
              'Very high reliability and service availability.',
              'Flexible and scalable solution.',
              'Centralized end-to-end management and administration.',
            ],
          },
          {
            title: 'Fiber Optic Interconnection',
            body: 'Fiber Optics enable instant communication across your locations (from 2 to over 50 sites), streamlining collaboration and protecting business continuity.',
          },
          {
            title: 'BWA Wireless DSL Interconnection',
            body: 'Exchange data quickly and securely across multiple sites using LAN/WAN interconnection, VPN, and Broadband Wireless Access (BWA) engineering designed specifically for multi-site enterprises.',
          },
        ],
      },
      {
        heading: 'Advantages',
        paragraphs: ['By interconnecting your locations:'],
        bullets: [
          'Telecom costs are significantly reduced.',
          'Data security via encryption protocols',
          'Protected long-term investment',
          'Simplified infrastructure',
          'Streamlined administration and mobility',
          'Easy integration with your information system',
        ],
      },
      {
        heading: 'Leased Lines',
        paragraphs: [
          'VIPNET leased lines guarantee a permanent, fast, stable, dedicated internet connection across radio, satellite, cable, or fiber optics, with quantifiable QoS and bandwidth from 128 Kbps up to dozens of Mbps.',
          'Granular bandwidth management from our core network prioritizes critical traffic, supporting speeds from 128 Kbps to 200 Mbps.',
        ],
      },
      {
        heading: 'Datacenter',
        paragraphs: [
          'Colocation in our datacenter delivers superior redundancy and resilience without the major capital costs of cooling, power, cabling, and physical security. Leverage our existing infrastructure to maximize server availability.',
        ],
        subheadings: [
          {
            title: 'If you are looking to:',
            bullets: [
              'Host your servers while ensuring data and application availability',
              'Improve reliability for critical business applications',
              'Store IT resources in a secure facility',
              'Build a backup or DRP / BCP site',
            ],
          },
          {
            title: 'Our VIPNET Colocate solution provides:',
            bullets: [
              'Rack space rental with redundant power (AC/DC)',
              'High-performance peering: 700+ agreements and 3 Tier-1 interconnections',
              'High-speed internet access',
              'Biometric, camera, badge, and PIN access control',
              'Seamless interconnection with Local Access Providers (LAP)',
              'Comprehensive supervision for people and hardware safety',
              'Fire detection and smoke aspiration',
              'Liquid leak detection',
              'Alerts for electrical or cooling failures',
            ],
          },
        ],
        details: [
          {
            title: 'Redundant network',
            body: 'Stay online with our 100% redundant premium network.',
          },
          {
            title: 'Modern datacenter',
            body: 'Your servers sit inside our private secure datacenter with redundant power and cooling.',
          },
          {
            title: 'Usage graphs',
            body: 'Detailed visibility into your daily bandwidth consumption.',
          },
          {
            title: '24/7 Support',
            body: 'Technical support is available 24/7/365 by email, phone, or live chat.',
          },
          {
            title: 'Custom pricing',
            body: 'Flexible offers tailored to your technical and financial requirements.',
          },
        ],
        closingSubheading: {
          title: 'Typically, your objective is to:',
          bullets: [
            'Shift from capital investment to a predictable monthly fee',
            'Reduce operating expenses for your machines',
            'Rely on 24/7 onsite teams without staffing overhead',
            'Scale infrastructure up or down flexibly',
            'Benefit from enterprise cooling and power continuity',
            'Enjoy fire protection, video surveillance, and access control without owning it',
          ],
        },
      },
      {
        heading: 'Monitoring & Supervision',
        paragraphs: [
          'Crystal-clear internet telephony is a reality today. VIPNET telephony solutions can cut phone budgets by over 50%, connecting your voice traffic to more than 200 destinations through global carrier partnerships.',
        ],
        subheadings: [
          {
            title: 'Features',
            bullets: [
              'Complete, continuous monitoring across every infrastructure node',
              'Monitoring clusters distributed across our datacenters',
              'Application and hardware supervision',
              'Direct link to our Network Operation Center (NOC) teams',
              'Event tracking and logging system',
              'Real-time email & SMS alerts',
              'Proactive analysis with tailored thresholds',
              'Threshold configuration for early incident prevention',
              'Application performance metrics',
              'Network and system probe monitoring',
            ],
          },
        ],
        closingParagraphs: [
          'VIPNET’s alliance with global internet telephony leaders ensures exceptional call clarity to more than 200 destinations.',
        ],
      },
    ],
  },

  '/carrier-wholesale': {
    breadcrumb: 'Carrier Wholesale',
    title: 'Carrier Wholesale',
    illustration: 'wholesale',
    sections: [
      {
        heading: 'International-grade connectivity',
        paragraphs: [
          'For over twenty years, VIPNET has delivered international-class connectivity backed by strong partnerships across Africa with global Tier-1 carriers.',
        ],
        details: [
          {
            title: 'Voice Interconnect',
            body: 'Because we operate our own infrastructure, we guarantee direct, high-quality links into and out of Africa across major global PoPs, offering IP or traditional voice circuits with guaranteed SLAs over fiber or satellite.',
          },
          {
            title: 'IPLC',
            body: 'International Private Leased Circuits (IPLC) give your organization its own private network, interconnecting regional branches and partners worldwide for seamless multimedia transfer and centralized backup.',
          },
          {
            title: 'International MPLS',
            body: 'VIPNET designs and manages on-demand international MPLS (Multi-Protocol Label Switching) connectivity end-to-end — from customer edge routers and local loops to our core transmission backbone, monitored 24/7 by our NOC.',
          },
          {
            title: 'IP Transit',
            body: 'Our Global IP Transit delivers high-quality connectivity starting at 10 Mbps and above for ISPs and enterprises with their own Autonomous System (AS) number. Our established backbone delivers 99.99% availability with over 300 peers in London and Africa.',
          },
        ],
      },
    ],
  },
}

export const CONTACTS_DATA_EN = {
  breadcrumb: 'Contact',
  title: 'Contact',
  subtitle: 'Have a need? A suggestion? A quote request? We are available 24/7.',
  address: 'Cocody 2 Plateaux, Boulevard des Martyrs, 06 BP 6252 Abidjan 06',
  phones: ['+ 225 27 22 52 62 00', '+225 27 20 25 69 09'],
  emails: ['[TO BE COMPLETED: email 1]', '[TO BE COMPLETED: email 2]'],
  formTitle: 'Do you have questions?',
  serviceNote: '[TO BE COMPLETED]',
}

export const UI_TEXT = {
  FR: {
    langGroup: 'Langue',
    langEn: 'Anglais',
    langFr: 'Français',
    homeAria: 'VIPNET — Accueil',
    navAria: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    menuTitle: 'Menu',
    switchToDark: 'Activer le mode nuit',
    switchToLight: 'Activer le mode jour',
    switchToDarkTitle: 'Passer en mode nuit',
    switchToLightTitle: 'Passer en mode jour',
    breadcrumbAria: "Fil d'Ariane",
    homeLabel: 'Accueil',
    footerAbout: 'À Propos',
    footerSite: 'Le Site',
    footerContact: 'Nos Coordonnées',
    seeMore: 'Voir +',
    readMore: 'Lire +',
    contactCtaTitle: 'CONTACTEZ-NOUS',
    contactCtaText: 'Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24',
    contactCtaBtn: 'Contacts',
    messagesTabAria: "Messages d'accueil",
    heroBadge: 'VIPNET · Abidjan',
    heroCaptions: [
      'Réseau radio & fibre VIPNET',
      'Boucle Locale Radio · VSAT · Fibre',
      'Supervision NOC 7J/7 · 24H/24',
    ],
    formName: 'Nom',
    formEmail: 'E-mail',
    formSubject: 'Objet',
    formMessage: 'Message',
    formSubmit: 'Envoyer le message',
    formServiceNote: "Service d'envoi :",
    formPlaceholder: '[À COMPLÉTER]',
    formPrepared: (subj) =>
      `Votre message a bien été préparé (${subj || 'sans objet'}). Le connecteur d'envoi serveur est marqué`,
    addressLabel: 'Adresse',
    phoneLabel: 'Téléphone',
    emailLabel: 'E-mail',
    contactsSubtitle: 'Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24',
    noSubject: 'sans objet',
    themeLabel: 'Thème',
    lightLabel: 'Jour',
    darkLabel: 'Nuit',
  },
  EN: {
    langGroup: 'Language',
    langEn: 'English',
    langFr: 'French',
    homeAria: 'VIPNET — Home',
    navAria: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Menu',
    switchToDark: 'Enable dark mode',
    switchToLight: 'Enable light mode',
    switchToDarkTitle: 'Switch to dark mode',
    switchToLightTitle: 'Switch to light mode',
    breadcrumbAria: 'Breadcrumb',
    homeLabel: 'Home',
    footerAbout: 'About',
    footerSite: 'Sitemap',
    footerContact: 'Contact Details',
    seeMore: 'See more',
    readMore: 'Read more',
    contactCtaTitle: 'CONTACT US',
    contactCtaText: 'Have a need? A suggestion? A quote request? We are available 24/7.',
    contactCtaBtn: 'Contact',
    messagesTabAria: 'Welcome messages',
    heroBadge: 'VIPNET · Abidjan',
    heroCaptions: [
      'VIPNET radio & fiber network',
      'Radio Local Loop · VSAT · Fiber',
      '24/7 NOC Monitoring & Support',
    ],
    formName: 'Name',
    formEmail: 'Email',
    formSubject: 'Subject',
    formMessage: 'Message',
    formSubmit: 'Send message',
    formServiceNote: 'Mail service:',
    formPlaceholder: '[TO BE COMPLETED]',
    formPrepared: (subj) =>
      `Your message has been prepared (${subj || 'no subject'}). The server mail connector is marked`,
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    contactsSubtitle: 'Have a need? A suggestion? A quote request? We are available 24/7.',
    noSubject: 'no subject',
    themeLabel: 'Theme',
    lightLabel: 'Light',
    darkLabel: 'Dark',
  },
}
