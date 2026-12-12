import java.util.*;

public class Main {
    public static void main(String[] args) {
        var q = new ArrayDeque<Integer>();
        var s = new ArrayDeque<Integer>();
        var pq = new PriorityQueue<Integer>();
        for (int x : new int[]{5, 1, 3}) { q.offer(x); s.push(x); pq.offer(x); }
        System.out.println(q.poll() + " " + s.pop() + " " + pq.poll());
    }
}
