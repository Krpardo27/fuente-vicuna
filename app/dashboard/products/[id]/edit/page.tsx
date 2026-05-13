import EditProductForm from "@/src/features/admin/products/EditProductForm"
import ProductForm from "@/src/features/admin/products/ProductForm"
import GoBackButton from "@/src/shared/components/ui/GoBackButton"
import Heading from "@/src/shared/components/ui/Heading"
import { prisma } from "@/src/lib/prisma"
import { notFound } from "next/navigation"

async function getProductById(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
  })

  if (!product) {
    notFound()
  }

  return product
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const product = await getProductById(id)

  console.log(product)

  return (
    <>
      <Heading>Editar producto: {product.name}</Heading>
      <GoBackButton />
      <EditProductForm>
        <ProductForm product={product} />
      </EditProductForm>
    </>
  )
}