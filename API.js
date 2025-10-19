const { log } = console;

/**
 * introduced in V1
 * `Able` is deprecated - use `Charlie`
 * @deprecated
 */
function Able() {
  log('Able');
}
/** introduced in V2 */
export function Baker() {
  log('Baker');
}
/** introduced in V3 to move `Able` */
export const Dog = {
  DogAble: () => {
    Able();
    log('with Dog');
  },
};
/** introduced in V4 to replace `Able` */
export function Charlie() {
  log('Charlie');
}
