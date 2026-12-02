#python newpage.py <name> <url slug>
#example:
#python newpage.py a abc
import os
import sys
import shutil
from pathlib import Path
from datetime import date
template_folder_path = Path("C:/Users/marsp/Desktop/Spring/code/templates")
destination_path = Path("C:/Users/marsp/Desktop/Spring/code/public/") / sys.argv[2]
shutil.copytree(template_folder_path, destination_path)
path_to_new_explanation = destination_path / "explanation.txt"
path_to_new_explanation.unlink()
path_to_new_index = destination_path / "index.html"
# print(template_folder_path)
# print(destination_path)
# print(os.listdir(template_folder_path))
#with open( "smth", "r", encoding="utf-8") as file:
index_content = path_to_new_index.read_text(encoding="utf-8")
index_content = index_content.replace( "{{name}}", sys.argv[1] )
date_today = date.today().strftime("%m/%d/%Y")
index_content = index_content.replace( "{{date}}", date_today)
path_to_new_index.write_text(index_content, encoding="utf-8")