import connectoDB from './db/index.js';
import dotenv from "dotenv";
import {app} from './app.js';
dotenv.config({
    path: './.env'
});

connectoDB().then(() => {
  app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
  });
}).catch((error) => {
  console.error('Error connecting to database:', error);
});



//     app.on('error', (error) => {
//       console.error('Server error:', error);
//     });
//     app.listen(process.env.PORT || 3000, () => {
//       console.log(`Server is running on port ${process.env.PORT || 3000}`);
//     });
//   } catch (error) {
//     console.error('Error connecting to MongoDB:', error);
//   }
// })();