function pro(text) {
         return new Promise(function(resolve) {
        let promptBox = document.createElement("div");
        let promptText = document.createElement("h2");
        let promptInput = document.createElement("input");
        let promptButton = document.createElement("button");
        let promptBoxStyle = promptBox.style;
        let promptTextStyle = promptText.style;
        let promptInputStyle = promptInput.style;
        let promptButtonStyle = promptButton.style;
        
        
        /**promptBox**/
        promptBox.id = "prompt-box";
        promptBoxStyle.background = "#adadad";
        promptBoxStyle.height = "30vh";
        promptBoxStyle.width = "80vw";
        promptBoxStyle.zIndex = "999";
        promptBoxStyle.maxWidth = "400px";
        promptBoxStyle.maxHeight = "300px";
        promptBoxStyle.position = "fixed";
        promptBoxStyle.top = "50%";
          
        promptBoxStyle.left = "50%";
        promptBoxStyle.transform = "translate(-50%, -50%)";
        promptBoxStyle.borderRadius = "12px";
        promptBoxStyle.padding = "12px";
        promptBoxStyle.minHeight = "250px";
        promptBoxStyle.boxShadow = "5px 5px 8px 5px #09D89E,-5px -5px 8px 5px #09D89E";
        
        /**promptText**/
        promptText.id = "prompt-text";
        promptText.innerText = text;
        promptTextStyle.position = "absolute";
        promptTextStyle.fontSize ="15px";    
        promptTextStyle.top = "20%";
        promptTextStyle.left = "50%";
        promptTextStyle.transform = "translate(-50%, -50%)";
        
        /**promptInput**/
        promptInput.id = "prompt-input";
        promptInputStyle.width = "70%";
        promptInputStyle.height = "10%";
        promptInputStyle.background = "#adadad";
        promptInputStyle.borderStyle = "none";
        promptInputStyle.borderBottomStyle = "solid";
        promptInputStyle.borderBottomColor = "#73c7ff";
        promptInputStyle.position = "absolute";
        promptInputStyle.bottom = "30%";
        promptInputStyle.left = "50%";
        promptInputStyle.transform = "translate(-50%, -50%)";
        promptInputStyle.outline = "none";
        
        
        /**promptButton**/
        promptButton.id = "prompt-button";
        promptButton.innerText = "Continue";
        promptButtonStyle.position = "absolute";
        promptButtonStyle.bottom = "5%";
        promptButtonStyle.left = "50%";
        promptButtonStyle.transform = "translate(-50%, -50%)";
        promptButtonStyle.background = "#73c7ff";
        promptButtonStyle.padding = "12px";
        promptButtonStyle.borderRadius = "12px";
        promptButtonStyle.borderStyle = "none";
        promptBox.appendChild(promptText);
        promptBox.appendChild(promptInput);
        promptBox.appendChild(promptButton);
        document.body.appendChild(promptBox);
        promptInput.focus();
        
        promptButton.onclick = function() {
          resolve(promptInput.value);
          promptBox.remove();
      };
      
        
        
        
         });
      }
