const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');
const { JobDescriptionParameters } = require('./Dto/JobDescriptionParameters');

/**
 * Service for generating job descriptions using SharpAPI.com
 */
class SharpApiJobDescriptionService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiJobDescriptionService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a job description based on a set of parameters
   * provided via JobDescriptionParameters DTO object.
   * This endpoint provides concise job details in the response format,
   * including the short description, job requirements, and job responsibilities.
   *
   * Only the job position `name` parameter is required inside jobDescriptionParameters.
   *
   * @param {JobDescriptionParameters} jobDescriptionParameters
   * @returns {Promise<string>} - The status URL.
   */
  async generateJobDescription(jobDescriptionParameters) {
    const data = jobDescriptionParameters.toJSON();
    const response = await this.makeRequest('POST', '/hr/job_description', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiJobDescriptionService, JobDescriptionParameters };