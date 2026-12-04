import { createController } from './controller.js';
import { createModel } from './model.js';
import { createView } from './view.js';

createController(createModel(), createView()).init();
