export * from './2.js';
export { default } from './2.js';
export const Dog = {
  /** **origin 3** */
  DogAble: () => {
    console.log('Able with Dog');
  },
};
const { DogAble } = Dog;
export { DogAble as Able };
