export const portfolioData = {
  name: "G Ashrith Gowda",
  role: "Software Engineer",
  tagline: "Building scalable web applications and intelligent systems for real-world impact.",

  contact: {
    email: "ashrithgowdawork@gmail.com",
    phone: "9380494201",
    location: "Bengaluru",
    portfolio: "ashrithgowda-codes.github.io/Portfolio",
    github: "https://github.com/AshrithGowda-codes",
    linkedin: "https://www.linkedin.com/in/ashrith-gowda-191a05250"
  },

  about: "Software Engineer with hands-on experience developing web applications and AI-powered software using Python, Flask, and REST APIs. Experienced in end-to-end application development, computer vision, machine learning, and 3D spatial analysis.",

  skills: {
    "Programming": ["Python", "C", "Java"],
    "Web": ["HTML", "CSS", "Flask", "Socket.IO"],
    "AI Engineering & 3D": ["Prompt Engineering", "OpenRouter API", "Multi-Agent Systems", "Open3D", "LiDAR", "Point Clouds", "Photogrammetry", "DEM"],
    "AI/ML": ["Machine Learning", "Deep Learning", "CNN", "TensorFlow", "Keras", "OpenCV", "MediaPipe", "Gemini API"],
    "Tools": ["Git", "GitHub", "VS Code"]
  },
  
  education: [
    {
      institution: "SDM Institute of Technology, Ujire, DK",
      degree: "Information Science",
      score: "CGPA: 7.5/10",
      period: "09/2023 – 12/2026"
    },
    {
      institution: "MDRS PU College, Gajanuru, Shimoga",
      degree: "PCMCs",
      score: "Percentage: 78/100",
      period: "04/2021 – 03/2023"
    }
  ],

  research: [
    {
      title: "Group Research on Crop Disease Detection Using Deep Learning",
      description: "Investigated CNN-based image classification, preprocessing, augmentation, and Flask deployment."
    },
    {
      title: "Group Research on 3D Volumetric Anomaly Detection in Topographical Data",
      description: "Investigated LiDAR/photogrammetry point-cloud processing, DEM differencing, voxel downsampling, and volumetric analysis."
    }
  ],

  achievements: [
    "Hackathon", "Ideathon", "KSRSAC", "Robothon", "NPTEL – Air Pollution Control", "Infosys Springboard"
  ],

  projects: [
    {
      title: "Crop Disease Detection",
      description: "Developed a CNN-based image classification system for detecting multiple crop diseases from leaf images. Built an end-to-end preprocessing pipeline using augmentation, noise reduction, and feature extraction. Integrated a Flask-based real-time image scanning interface for image upload/capture and disease prediction.",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask"]
    },
    {
      title: "Cursor Control by Hand Gestures",
      description: "Developed a real-time touch-free cursor control system using hand-landmark detection and gesture recognition. Implemented mouse tracking, click gestures, and drag controls mapped to finger movements. Optimized tracking and smoothing algorithms for low-latency webcam interaction.",
      tech: ["Python", "OpenCV", "MediaPipe"]
    },
    {
      title: "3D Volumetric Anomaly Detection in Topographical Data",
      description: "Developed a 3D spatial analysis engine for processing high-resolution LiDAR and drone photogrammetry point clouds. Designed a grid-based DEM differencing algorithm to detect topographical anomalies and calculate material loss in cubic meters. Built an interactive 3D anomaly dashboard and optimized point-cloud processing using height-based visualization and precision voxel downsampling.",
      tech: ["Python", "Open3D", "NumPy", "LasPy", "Matplotlib"]
    }
  ]
};
