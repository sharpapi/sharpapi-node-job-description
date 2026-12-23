![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Job Description Generator API for Node.js

## 💼 Generate professional job descriptions — powered by SharpAPI AI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-job-description.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-description)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-job-description.svg)](LICENSE)

**SharpAPI Job Description Generator** creates comprehensive, professional job descriptions based on role requirements. Streamlines recruitment by generating well-structured job postings quickly.

Learn more about the [Job Description Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/job-description-generator) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [API Endpoint](#api-endpoint)
8. [Error Handling](#error-handling)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-job-description
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiJobDescriptionService, JobDescriptionParameters } = require('@sharpapi/sharpapi-node-job-description');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiJobDescriptionService(apiKey);

const jobParameters = new JobDescriptionParameters('Senior Software Engineer');

async function processText() {
  try {
    // Submit processing job
    const statusUrl = await service.generateJobDescription(jobParameters);
    console.log('Job submitted. Status URL:', statusUrl);

    // Fetch results (polls automatically until complete)
    const result = await service.fetchResults(statusUrl);
    console.log('Result:', result.getResultJson());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

processText();
```

---

## API Documentation

### Methods

The service provides methods for processing content asynchronously. All methods return a status URL for polling results.

**`generateJobDescription(jobDescriptionParameters)`** takes a `JobDescriptionParameters`:

`new JobDescriptionParameters(name, company_name, minimum_work_experience, minimum_education, employment_type, required_skills, optional_skills, country, remote, visa_sponsored, voice_tone, context, language)`

Only `name` (position name) is required. `required_skills` / `optional_skills` are arrays; `remote` / `visa_sponsored` are booleans.

For complete API specifications, see the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsa9).

### Response Format

The API returns structured JSON data. Response format varies by endpoint - see documentation for details.

---

## Examples

### Basic Example

```javascript
const { SharpApiJobDescriptionService } = require('@sharpapi/sharpapi-node-job-description');

const service = new SharpApiJobDescriptionService(process.env.SHARP_API_KEY);

// Customize polling behavior if needed
service.apiJobStatusPollingWait = 180; // Wait up to 3 minutes (seconds)

// Use the service
// ... (implementation depends on specific service)
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/ai/hr-tech/job-description-generator).

---

## Use Cases

- **Recruitment**: Generate consistent job descriptions
- **Job Postings**: Create compelling job advertisements
- **Career Pages**: Populate career sites with professional descriptions
- **ATS Integration**: Generate standardized job descriptions for applicant tracking
- **Internal Postings**: Create job descriptions for internal opportunities
- **Compliance**: Ensure job descriptions meet legal requirements

---

## API Endpoint

**POST** `/hr/job_description`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsa9)
- [Product Page](https://sharpapi.com/en/catalog/ai/hr-tech/job-description-generator)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. `fetchResults()` resolves for failed jobs too, so check `job.getStatus()`; it throws a 408 when polling times out.

---

## Related Packages

- [@sharpapi/sharpapi-node-parse-resume](https://www.npmjs.com/package/@sharpapi/sharpapi-node-parse-resume)
- [@sharpapi/sharpapi-node-related-skills](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-skills)
- [@sharpapi/sharpapi-node-related-job-positions](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-job-positions)

Related APIs on SharpAPI.com:

- [Related Job Positions Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/related-job-positions-generator)
- [Related Skills Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/related-skills-generator)
- [Resume/CV Job Match Score API](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-job-match-score)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-job-description/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
