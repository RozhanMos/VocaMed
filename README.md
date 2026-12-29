
# VocaMed — AI Medical Scribe

VocaMed is a full-stack, AI-powered medical documentation
platform developed for ConUHacks 2026. It aims to reduce
manual clinical documentation by transforming spoken medical
conversations into structured SOAP notes.

## Features

- Real-time speech-to-text transcription using ElevenLabs.
- AI-generated structured SOAP notes using GPT-4.1-mini.
- Data storage and synchronization using Supabase.
- Interactive frontend built with React and TypeScript.
- Backend processing and API integration using FastAPI.
- Error handling and TypeScript and JSON validation for
  reliable data processing.

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React, TypeScript |
| Backend | Python, FastAPI |
| Database | Supabase |
| Transcription | ElevenLabs |
| Artificial Intelligence | OpenAI GPT-4.1-mini |
| Version Control | Git, GitHub |

## How It Works

1. The user records a spoken medical conversation.
2. ElevenLabs converts the audio into text.
3. The backend processes the transcription.
4. GPT-4.1-mini generates a structured SOAP note.
5. The generated documentation is displayed through
   the application's interface.
   ​```mermaid
flowchart LR
    A[Audio Recording] --> B[ElevenLabs Transcription]
    B --> C[FastAPI Backend]
    C --> D[OpenAI GPT-4.1-mini]
    D --> E[Structured SOAP Note]
​```

## SOAP Note Structure

- **Subjective:** Patient-reported symptoms and concerns.
- **Objective:** Observable clinical findings.
- **Assessment:** Clinical assessment.
- **Plan:** Proposed next steps.

## Technical Highlights

- Full-stack development and frontend-backend integration.
- Integration of speech recognition and generative AI APIs.
- Structured JSON processing and TypeScript validation.
- Data synchronization and error handling.

## Configuration

The application requires API credentials for its external
services. Credentials should be configured through local
environment variables and must not be committed to source
control.

## Project Background

Originally developed during ConUHacks 2026, this project
explores how artificial intelligence can streamline clinical
documentation workflows.

This repository is a portfolio copy maintained by
Rozhan Mostafavi.

## Disclaimer

VocaMed is an educational hackathon prototype. It is not
intended for clinical use or as a substitute for professional
medical judgment.

## Author

**Rozhan Mostafavi**

Software Engineering Co-op Student at McGill University
| Minor in Applied Artificial Intelligence

[GitHub](https://github.com/RozhanMos) |
[LinkedIn](https://www.linkedin.com/in/rozhan-mostafavi/)
