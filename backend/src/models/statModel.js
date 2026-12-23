const MongoCollectionModel = require('./mongoCollectionModel');

// Where a stat's number comes from. "manual" uses the value typed in the admin;
// every other source is counted live from the portfolio data on the website.
const STAT_SOURCES = ['manual', 'experience-years', 'projects', 'clients', 'skills', 'certificates', 'blogs'];

const now = '2026-01-01T00:00:00.000Z';
const defaults = [
  { label: 'Years experience', source: 'experience-years', value: 1, suffix: '+', order: 1 },
  { label: 'Projects shipped', source: 'projects', value: 0, suffix: '+', order: 2 },
  { label: 'Design systems', source: 'manual', value: 5, suffix: '', order: 3 },
  { label: 'Clients served', source: 'clients', value: 0, suffix: '', order: 4 },
].map((stat, index) => ({
  _id: `default-stat-${index + 1}`,
  slug: stat.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  createdAt: now,
  updatedAt: now,
  ...stat,
}));

class StatModel extends MongoCollectionModel {
  normalize(payload, options) {
    const record = super.normalize(payload, options);
    if (record.source && !STAT_SOURCES.includes(record.source)) {
      this.invalidField('source', `one of: ${STAT_SOURCES.join(', ')}`);
    }
    if (record.value != null && record.value < 0) this.invalidField('value', 'zero or more');
    return record;
  }
}

module.exports = new StatModel({
  name: 'stats',
  titleField: 'label',
  required: ['label', 'source'],
  initialRecords: defaults,
  fields: {
    label: 'string', slug: 'string', source: 'string', value: 'number', suffix: 'string', order: 'number',
  },
});
module.exports.STAT_SOURCES = STAT_SOURCES;
