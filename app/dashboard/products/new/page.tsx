
import AddProductForm from '@/src/features/admin/products/AddProductForm'
import ProductForm from '@/src/features/admin/products/ProductForm'
import GoBackButton from '@/src/shared/components/ui/GoBackButton'
import Heading from '@/src/shared/components/ui/Heading'
import React from 'react'

export default function CreateProductPage() {
  return (
    <>
      <Heading>Crear nuevo producto</Heading>

      <GoBackButton />

      <AddProductForm>
        <ProductForm />
      </AddProductForm>

    </>
  )
}
