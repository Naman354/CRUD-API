const Schema_Structure = require("../models/productModel");

const getRouteById = async (req, res) => {
    try{
        const {id} = req.params;
        const info = await Schema_Structure.findById(id);
        res.status(200).json({
            success:true ,
            data : info,
            message : "Data is fetched",
        });
    } catch(err){

        res.status(500).json(
        {
            success:false ,
            message : "Error",
        });
    }
}

    const getRoute = async (req, res) =>{

    try{
        const info = await Schema_Structure.find({});

        res.status(200).json({
            success:true ,
            data : info,
            message : "All the data is fetched",
        });

    }
    catch(err){

        res.status(500).json(
        {
            success:false ,
            message : "Error",
        });
    }
}

const postRoute = async (req, res) => {
    console.log(req.body)
    try{
        const {name, price, description, category, stock} = req.body;
        const response = await Schema_Structure.create({name, price, description, category, stock});

        res.status(200).json({
            success:true, 
            data:response,
            message : "New Data Added",
        });
    }
    catch(error){
        console.log(error)
        res.status(500).json({
            success:false,
            message :"Error",
        });
    }

}

const patchRoute = async (req, res) => {
    try{
        const {id} = req.params;
        const {name, price, description, category, stock} = req.body;
        
        const updates={};
        if (typeof name !== "undefined") updates.name=name;
        if (typeof price !== "undefined") updates.price=price;
        if (typeof description !== "undefined") updates.description=description;
        if (typeof stock !== "undefined") updates.stock=stock;
        if (typeof category !== "undefined") updates.category=category;

        updates.updatedAt = Date.now();

        const patch = await Schema_Structure.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        });
        
        res.status(200).json({
            success:true,
            data : patch,
            message : "Data Updated"
        });
    }
    
    catch(err){
        res.status(500).json({
            success:false,
            message:"Error",
        });
    }
}

const deleteRoute = async (req, res) => {
    try{
        const {id} = req.params;

        await Schema_Structure.findByIdAndDelete(id);

        res.status(200).json({
            success:true,
            message:"Route Deleted",
        });
            
    } catch(err) {

        res.status(500).json({
            success:false,
            message:"Error"
        });

    }

}

const putRoute = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!Object.keys(updates).length) {
      return res.status(400).json({
        success: false,
        message: "No update data provided",
      });
    }

    const put = await Schema_Structure.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!put) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    res.status(200).json({
      success: true,
      data: put,
      message: "Data Updated",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
};

module.exports = {
    getRouteById,
    deleteRoute,
    putRoute,
    patchRoute,
    postRoute,
    getRoute,
}