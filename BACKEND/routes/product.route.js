import express from 'express'
import { createProduct, updateProduct ,getProducts,deleteProduct} from '../controller/product.controler.js'

const router = express.Router()



router.get("/", getProducts)  

router.post("/", createProduct);


router.delete("/:id", deleteProduct)


router.put("/:id", updateProduct)


export default router