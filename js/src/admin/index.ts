import app from 'flarum/admin/app';

export { default as extend } from './extend';

app.initializers.add('blenderrus-indexnow', () => {
  const extension = app.data.extensions['blenderrus-indexnow'];
  const key = 'blenderrus-indexnow.admin.description';

  if (extension && app.translator.translations[key]) {
    extension.description = app.translator.trans(key, {}, true);
  }
});
