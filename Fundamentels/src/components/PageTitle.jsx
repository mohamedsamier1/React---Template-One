import useDocumentTitle from "../hooks/useDocumentTitle";
function PageTitle({title , description , docTitle = title}){
  useDocumentTitle(docTitle);
  return(
  <div>
    <h1>{title}</h1>
    <p>{description&& <p>{description}</p>}</p>
  </div>
  );
}
export default PageTitle;