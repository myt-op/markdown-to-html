function editorEvents(editor, marked){
    editor.onDidChangeModelContent(()=>{
        const text = editor.getValue();
        const html = marked.parse(text);
        const preview = document.getElementById("preview");

        preview.innerHTML = html;
    });

    document.getElementById("convert-form").addEventListener("submit",(e)=>{
        e.preventDefault();

        const mode = document.querySelector("input[name='mode']:checked").value;
        const markdown = editor.getValue();

        
        fetch("/convert.php",
            {
                method: "POST", 
                headers:{"Content-Type": "application/json"}, 
                body: JSON.stringify({markdown:markdown})
            })
        
        .then(res => res.blob())
        .then(blob=>{
            const url = URL.createObjectURL(blob);
            if(mode==="download"){
                
                const a = document.createElement("a");

                a.download = "output.html";
                a.href = url;
                a.click();
                URL.revokeObjectURL(url);
            }else if(mode==="preview"){
                window.open(url, "_blank");
                URL.revokeObjectURL(url);
            }
        });
                
            
            
        

    });
}