const MongoCollectionModel = require('./mongoCollectionModel');

// Where a photo appears on the website.
const PHOTO_PLACEMENTS = ['home', 'about'];

const now = '2026-01-01T00:00:00.000Z';
const defaults = [
  { title: 'Kapil Kumar Mahato', image: '/profile-picture.png', placement: 'home', kicker: 'KKM · Full-stack', text: 'Web & mobile developer · Kathmandu', order: 1 },
  { title: 'Building with teams', image: '/hero/kapil-at-work.jpg', placement: 'home', kicker: 'On the job', text: 'Turning ideas into shipped products', focus: 'center 30%', order: 2 },
  { title: 'Portrait of Kapil Kumar Mahato', image: '/profile-picture.png', placement: 'about', kicker: '', text: '', order: 1 },
  { title: 'Kapil Kumar Mahato at work', image: '/hero/kapil-at-work.jpg', placement: 'about', kicker: '', text: '', order: 2 },
].map((photo, index) => ({
  _id: `default-photo-${index + 1}`,
  slug: `${photo.placement}-${photo.title}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  published: true,
  createdAt: now,
  updatedAt: now,
  ...photo,
}));

class PhotoModel extends MongoCollectionModel {
  normalize(payload, options) {
    const record = super.normalize(payload, options);
    if (record.placement && !PHOTO_PLACEMENTS.includes(record.placement)) {
      this.invalidField('placement', `one of: ${PHOTO_PLACEMENTS.join(', ')}`);
    }
    // A full web address, or a file in the website's public folder such as /hero/photo.jpg.
    if (record.image && !/^(https?:\/\/|\/(?!\/))/i.test(record.image)) {
      this.invalidField('image', 'a web address starting with https:// or a site path starting with /');
    }
    return record;
  }
}

module.exports = new PhotoModel({
  name: 'photos',
  titleField: 'title',
  required: ['title', 'image', 'placement'],
  publishedField: 'published',
  initialRecords: defaults,
  fields: {
    title: 'string', slug: 'string', image: 'string', placement: 'string', kicker: 'string',
    text: 'string', focus: 'string', order: 'number', published: 'boolean',
  },
});
module.exports.PHOTO_PLACEMENTS = PHOTO_PLACEMENTS;
