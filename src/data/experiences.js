export const experiences = [
  {
    company: 'Adobe',
    role: 'Software Engineering Intern',
    date: 'May 2026 – Aug 2026',
    logo: '/logos/adobe.png',
    headline: 'Distributed Systems for Big Data Processing within Adobe Analytics',
    bullets: [
      'Designed Java MCP server to expose Kafka health data for on-demand querying',
      'Created Scala back-end service for large-scale data ingestion in downstream services, increasing throughput by 15\%',
      'Built CI/CD Pipelines for 3 microservices using CircleCI and Argo on Kubernetes to reduce failed deployments',
      'Learned a lot about functional programming (Scala) and software reliability (Prometheus/Grafana)',
    ],
    link: null, 
  },
  {
    company: 'Penn Electric Racing',
    role: 'Hardware/Software Engineer',
    date: 'Sep 2025 – Present',
    logo: '/logos/PER.jpg',
    headline: 'Embedded Systems for Data Acquisition PCB',
    bullets: [
      'Authored STM32 embedded C firmware for low-latency USB data streaming during structural integrity testing',
      'Designed a PCB to host a Raspberry Pi CM5 for REV12 Data Acquisition Board',
      'Embedded systems are really cool'
    ],
    link: null,
  },
  {
    company: 'University of Utah, National Science Foundation REU',
    role: 'Research Intern',
    date: 'May 2025 – Aug 2025',
    logo: '/logos/utah.png',
    headline: 'Reinforcement Learning for RF Circuit Design and Manufacturing',
    bullets: [
      'Designed reinforcement learning pipeline for the design of pixelated RF filters with PyTorch',
      'Simulated thousands of RF designs with Keysight ADS, Ansys HFSS, and CST Studio',
      'Designed a 50-node Dask distributed cluster in Python to improve simulation throughput by 3x'
    ],
    link: null,
  },
  {
    company: 'Quantel Asset Management',
    role: 'Software Engineer Intern (Part-Time)',
    date: 'May 2025 – Aug 2025',
    logo: '/logos/quantel.jpg',
    headline: 'Latency Reduction for Large Financial Datasets',
    bullets: [
      'Engineered an ETL pipeline to migrate PostgreSQL datasets to AWS S3, cutting downstream load times by 20\%',
      'Shipped REST endpoints and TypeScript/React analytics dashboard; authored design docs for internal tool',
      'Utilized scikit-learn for implementation of gradient-boosting algorithms for position prediction'
    ],
    link: null,
  },
  {
    company: 'Princeton Plasma Physics Laboratory',
    role: 'Research Intern',
    date: 'May 2024 – Aug 2024',
    logo: '/logos/pppl.jpg',
    headline: 'C++ and HDF5 Memory Management for Low-Temperature Plasma Simulation Software',
    bullets: [
      'Engineered C++ HDF5 storage layer for semiconductor design software, handling concurrent access to large-scale simulation data on HPC clusters',
      'Cut I/O latency 27\% through collective MPI-IO and chunk tuning across large-scale HPC workloads',
    ],
    link: null,
  },
]
