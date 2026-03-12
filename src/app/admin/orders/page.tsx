
"use client";

import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Trash2 } from "lucide-react";

export default function OrdersPage() {
  const firestore = useFirestore();
  
  const ordersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "orders");
  }, [firestore]);

  const { data: orders, isLoading } = useCollection(ordersQuery);

  const updateStatus = (orderId: string, newStatus: string) => {
    const orderRef = doc(firestore, "orders", orderId);
    updateDocumentNonBlocking(orderRef, { status: newStatus });
  };

  const deleteOrder = (orderId: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই অর্ডারটি ডিলিট করতে চান?")) return;
    const orderRef = doc(firestore, "orders", orderId);
    deleteDocumentNonBlocking(orderRef);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">অর্ডার ম্যানেজমেন্ট</h1>
        <Badge variant="outline" className="text-lg px-4 py-1">
          মোট অর্ডার: {orders?.length || 0}
        </Badge>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>কাস্টমার</TableHead>
              <TableHead>প্যাকেজ</TableHead>
              <TableHead>ফেসবুক পেজ</TableHead>
              <TableHead>স্ট্যাটাস</TableHead>
              <TableHead>অ্যাকশন</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders?.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="font-bold">{order.customerName}</div>
                  <div className="text-xs text-muted-foreground">{order.customerPhone}</div>
                </TableCell>
                <TableCell>{order.packageName}</TableCell>
                <TableCell>
                  <a href={order.facebookPageLink} target="_blank" className="text-primary hover:underline text-xs truncate max-w-[150px] block">
                    লিংক দেখুন
                  </a>
                </TableCell>
                <TableCell>
                  <Select
                    defaultValue={order.status}
                    onValueChange={(val) => updateStatus(order.id, val)}
                  >
                    <SelectTrigger className="w-[130px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Processing">Processing</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteOrder(order.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {orders?.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  কোন অর্ডার পাওয়া যায়নি।
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
