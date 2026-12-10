// افتح script.google.com ، الصق الكود ، ثم شغّل createSurvey
function createSurvey() {
  const form = FormApp.create('استطلاع: اعتمادنا على الخدمات الرقمية والسحابية');
  form.setDescription('استطلاع مدرسي، دون جمع أسماء.');
  ['هل تستخدم خدمات رقمية يومياً؟','هل تستخدم التخزين السحابي؟','هل تستخدم أدوات الذكاء الاصطناعي؟']
    .forEach(q => form.addMultipleChoiceItem().setTitle(q).setChoiceValues(['نعم','لا']).setRequired(true));
  form.addMultipleChoiceItem().setTitle('كم ساعة تقضيها على الإنترنت يومياً؟')
    .setChoiceValues(['أقل من 2','2 إلى 5','أكثر من 5']);
  Logger.log(form.getPublishedUrl());
}
