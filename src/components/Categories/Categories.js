import "./Categories.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function Categories() {
    const userId = localStorage.getItem("userId");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');

        console.log('name:', name);

        const response = await fetch('/categories/category', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userId, name })
        });

        if (!response.ok) {
            throw new Error('Failed to add category')
        }
    };

    return (       
        <div className="category-page">
            <div className="category-card">
                <h1>Add Category</h1>

                <p className="category-subtitle">Create a new spending category</p>

                <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formCategoryName">
                    <Form.Label>Category Name</Form.Label>
                    <Form.Control name="name" type="text" placeholder="Enter category name" required />
                </Form.Group>

                <Button className="category-button" variant="primary" type="submit" >Add Category</Button>
                </Form>
            </div>
        </div>
    );
}

export default Categories;