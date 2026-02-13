export default {
  install(app, options) {
    let currentLan = 'ru'

    app.config.globalProperties.$alert = text => window.alert(text)

    console.log(app);
    // console.log(options);

    const changeLanguages = () => {
      console.log(currentLan)

      return currentLan = currentLan === 'ru' ? 'eng' : 'ru'
    }

    app.config.globalProperties.$i18n = key => key.split('.')
      .reduce((words, key) => words[key] || '=== UNKKNOWS ===', options[currentLan])
    // console.log(key.split('.').reduce((words, key) => words[key] || '=== UNKKNOWS ===', options));


    app.provide('toggleI18N', changeLanguages)
  }
}