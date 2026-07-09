
to get the project run the following

git repo link
https://github.com/ikubi2020-sketch/online_shop.git

git remote
git remote add origin https://github.com/ikubi2020-sketch/online_shop.git

the server run on commend => start in file main.js


the program manege a books shop .
information of products and costumers is being held in a json file

endpoints  divided by files under routes directory

file basic_clint_interaction.js prefix Route "/clint"

GET "/"  return opening message
GET "/health" return a message that the server is OK
GET "/products"  return list of all products sorted (see details in filter)
GET "account/balance"  show a clint balance 
GET "/order" return list of customer history

file cartRoutes.js prefix Route "/cart"

GET "/cart" return cart of customer by costumerID
POST "cart/item" adding an item from customer cart
DELETE "/cart/item/:productID" removed a product from a cart
POST "/order/checkout" add a new order to the file and checking out of the system

file products.js prefix Route "/products"

filter routs (under products routes)
GET "products/filter/?inStoke=True" return all products still in stoke
GET "products/filter/?maxPrice=50" return all products with a cost lower then the filter
GET "products/filter/?search=hobbit" return product by name 


noticed I changed the last 3 and I added the word filter to clearly what it does 

db hold all json .

routes all all routs divided to 3 files as can be seen before