import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from "../utils/ApiResponse.js";
import { Product } from '../models/product.models.js'; 

const registerProduct = asyncHandler(async (req, res) => {

    const { name, description, price, stock } = req.body;

    if (
        [name, description, price, stock].some(
            (field) => field === undefined || field === null || field.toString().trim() === ""
        )
    ) {
        throw new ApiError(400, "All fields are required");
    }

    
    const existedProduct = await Product.findOne({ name });

    if (existedProduct) {
        throw new ApiError(400, "Product already exists");
    }

   
    const product = await Product.create({
        name,
        description,
        price,
        stock
    });

   
    const createdProduct = await Product.findById(product._id);

    if (!createdProduct) {
        throw new ApiError(500, "Product creation failed");
    }

    
    return res.status(201).json(
        new ApiResponse(201, createdProduct, "Product registered successfully")
    );
});

export {
    registerProduct
};