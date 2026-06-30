function shake(id){
  const element = document.getElementById(id);

  element.classList.remove("shake");
  void element.offsetWidth;
  element.classList.add("shake");
}