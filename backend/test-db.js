const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/lost-and-found')
  .then(async () => {
    console.log('Connected');
    const Test = mongoose.model('Test', new mongoose.Schema({ name: String }));
    await Test.create({ name: 'Hello' });
    const docs = await Test.find();
    console.log('Docs:', docs);
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
