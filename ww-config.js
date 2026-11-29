export default {
  editor: { label: { en: 'EU CRA Hub — AI Product Lifecycle Intelligence' }, icon: 'layout' },
  properties: {
    apiBaseUrl: { label: { en: 'Local API base URL' }, type: 'Text', section: 'settings', bindable: true, defaultValue: 'http://127.0.0.1:8000/api/v1' },
    defaultView: { label: { en: 'Initial view (dashboard, catalogue, discovery, comparison, recommendations, lifecycle, evidence, governance, performance)' }, type: 'Text', section: 'settings', defaultValue: 'dashboard' },
    defaultCategory: { label: { en: 'Initial category (IPDU, CDU, GATEWAY)' }, type: 'Text', section: 'settings', defaultValue: 'IPDU' },
    pollingIntervalMs: { label: { en: 'Job polling interval (ms)' }, type: 'Number', section: 'settings', defaultValue: 2000 },
    readOnly: { label: { en: 'Disable starting new demo jobs' }, type: 'OnOff', section: 'settings', defaultValue: true }
  },
  triggerEvents: [
    { name: 'job-submitted', label: { en: 'Demo job submitted' }, event: { job_id: '' } },
    { name: 'analysis-loaded', label: { en: 'Analysis loaded' }, event: { job_id: '', category: '', dataset_kind: 'SYNTHETIC' } }
  ]
};
