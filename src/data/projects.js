export const projects = [
  {
    title: 'Two-Axis Self-Stabilizing Camera Gimbal',
    year: '2026',
    blurb:
      'Designed a two-axis camera gimbal with software in bare-metal C. I used a PID algorithm to control the camera for self-stabilization, and integrated an ESP32 with a UART for wireless remote-control input from a Flask web interface.',
    tags: ['[C]', '[AVR]', '[ESP32]', '[Python]', '[JavaScript]'],
    href: '',
  },
  {
    title: 'Catalyst',
    year: '2026',
    blurb:
      'Built a full-stack, natural-language software analysis platform to correlate price movements to real-world news using a RAG pipeline with OpenAI embeddings/vector search. The app aggregated multi-source financial news via a Flask REST API and Next.js UI.',
    tags: ['[LangChain]', '[TypeScript]', '[Next.js]', '[Flask]', '[OpenAI]', '[PostgreSQL]'],
    href: '',
  },
  {
    title: 'Instagram Replica',
    year: '2025',
    blurb:
      'Built a full-stack Instagram-style app with a React client and Node REST API over MySQL and AWS S3. Additionally, I created a Spark ranking job for recommendations, allowing the app to stream real-time feeds through Kafka consumers.',
    tags: ['[React]', '[TypeScript]', '[Node.js]', '[MySQL]', '[Spark]', '[Kafka]'],
    href: '',
  },
  {
    title: 'Pipelined RISC-V CPU',
    year: '2026',
    blurb:
      'Implemented a 5-stage RV32IM core in SystemVerilog with static branch prediction, bypassing logic, and hazard detection, closing timing at 95 MHz. Designed a custom I/D cache with the AXI4-Lite protocol and validated the design on an FPGA.',
    tags: ['[SystemVerilog]', '[RISC-V]', '[FPGA]'],
    href: '',
  },
]
