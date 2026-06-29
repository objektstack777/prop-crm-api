const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

async function getProperties(req, res) {
  const properties = await getDB().collection("properties").find().toArray();
  res.json(properties);
}

async function searchProperties(req, res) {
  const searchTerm = req.query.propertyName || "";

  const properties = await getDB()
    .collection("properties")
    .find({
      propertyName: { $regex: searchTerm, $options: "i" }
    })
    .toArray();

  res.json(properties);
}

async function createProperty(req, res) {
  const newProperty = {
    ...req.body,
    created_at: new Date(),
    updated_at: new Date()
  };

  const result = await getDB().collection("properties").insertOne(newProperty);
  res.status(201).json({ message: "Property created", id: result.insertedId });
}

async function updateProperty(req, res) {
  const result = await getDB().collection("properties").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...req.body, updated_at: new Date() } }
  );

  res.json({ message: "Property updated", modified: result.modifiedCount });
}

async function deleteProperty(req, res) {
  const result = await getDB()
    .collection("properties")
    .deleteOne({ _id: new ObjectId(req.params.id) });

  res.json({ message: "Property deleted", deleted: result.deletedCount });
}

module.exports = {
  getProperties,
  searchProperties,
  createProperty,
  updateProperty,
  deleteProperty
};