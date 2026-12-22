const { SharpApiJobDescriptionService, JobDescriptionParameters } = require('../src');
const { version } = require('../package.json');

const STATUS_URL = 'https://sharpapi.com/api/v1/hr/job_description/job/status/abc';

describe('SharpApiJobDescriptionService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiJobDescriptionService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: STATUS_URL } });
  });

  test('posts the job name to /hr/job_description and returns the status URL', async () => {
    const statusUrl = await service.generateJobDescription(new JobDescriptionParameters('Senior PHP Developer'));

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/job_description', {
      name: 'Senior PHP Developer',
      company_name: null,
      minimum_work_experience: null,
      minimum_education: null,
      employment_type: null,
      required_skills: null,
      optional_skills: null,
      country: null,
      remote: null,
      visa_sponsored: null,
      voice_tone: null,
      context: null,
      language: null,
    });
    expect(statusUrl).toBe(STATUS_URL);
  });

  test('sends every parameter under its API field name', async () => {
    const parameters = new JobDescriptionParameters(
      'Senior PHP Developer',
      'Acme Inc.',
      '5 years',
      "Bachelor's degree",
      'full-time',
      ['PHP', 'Laravel'],
      ['Docker'],
      'Germany',
      true,
      false,
      'professional',
      'Mention the four-day week.',
      'German',
    );

    await service.generateJobDescription(parameters);

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/job_description', {
      name: 'Senior PHP Developer',
      company_name: 'Acme Inc.',
      minimum_work_experience: '5 years',
      minimum_education: "Bachelor's degree",
      employment_type: 'full-time',
      required_skills: ['PHP', 'Laravel'],
      optional_skills: ['Docker'],
      country: 'Germany',
      remote: true,
      visa_sponsored: false,
      voice_tone: 'professional',
      context: 'Mention the four-day week.',
      language: 'German',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-job-description/${version}`);
  });
});
